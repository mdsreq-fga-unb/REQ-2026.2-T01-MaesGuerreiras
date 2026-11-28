import { mensagemErro, statusDoErro } from './http'

export type TipoEnvio = 'familia' | 'participante' | 'frequencias'

export type EnvioPendente = {
  chave: string
  tipo: TipoEnvio
  url: string
  corpo: Record<string, unknown>
  rotulo: string
  criadoEm: string
  recusa?: string
}

export type Armazenamento = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const PREFIXO = 'mg'
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const STATUS_DE_REDE = new Set([502, 503, 504])

export function chaveDaFila(usuarioId: string) {
  return `${PREFIXO}:envios:${usuarioId}`
}

export function chaveDoRascunho(usuarioId: string, nome: string) {
  return `${PREFIXO}:rascunho:${usuarioId}:${nome}`
}

export function novaChaveDeEnvio(): string {
  return globalThis.crypto.randomUUID()
}

export function chaveDeEnvioValida(valor: unknown): string | null {
  return typeof valor === 'string' && UUID.test(valor.trim()) ? valor.trim().toLowerCase() : null
}

export function ehChaveRepetida(erro: { code?: string, message?: string, details?: string } | null | undefined) {
  return erro?.code === '23505' && /chave_envio/.test(`${erro.message ?? ''} ${erro.details ?? ''}`)
}

export function falhaDeConexao(falha: unknown, semConexao = false): boolean {
  if (semConexao) return true
  const status = statusDoErro(falha)
  if (status !== null) return STATUS_DE_REDE.has(status)
  return (falha as { name?: string } | null)?.name === 'FetchError'
}

function lerJson<T>(armazenamento: Armazenamento, chave: string, padrao: T): T {
  try {
    const texto = armazenamento.getItem(chave)
    return texto ? JSON.parse(texto) as T : padrao
  }
  catch {
    return padrao
  }
}

function gravarJson(armazenamento: Armazenamento, chave: string, valor: unknown) {
  armazenamento.setItem(chave, JSON.stringify(valor))
}

export function lerFila(armazenamento: Armazenamento, usuarioId: string): EnvioPendente[] {
  const fila = lerJson<EnvioPendente[]>(armazenamento, chaveDaFila(usuarioId), [])
  return Array.isArray(fila) ? fila : []
}

function gravarFila(armazenamento: Armazenamento, usuarioId: string, fila: EnvioPendente[]) {
  if (fila.length) gravarJson(armazenamento, chaveDaFila(usuarioId), fila)
  else armazenamento.removeItem(chaveDaFila(usuarioId))
}

export function guardarEnvio(armazenamento: Armazenamento, usuarioId: string, envio: EnvioPendente) {
  const fila = lerFila(armazenamento, usuarioId).filter(item => item.chave !== envio.chave)
  gravarFila(armazenamento, usuarioId, [...fila, envio])
}

export function descartarEnvio(armazenamento: Armazenamento, usuarioId: string, chave: string) {
  gravarFila(armazenamento, usuarioId, lerFila(armazenamento, usuarioId).filter(item => item.chave !== chave))
}

export type ResultadoDoReenvio = { enviados: number, recusados: number, semConexao: boolean }
export async function reenviarFila(
  armazenamento: Armazenamento,
  usuarioId: string,
  enviar: (envio: EnvioPendente) => Promise<unknown>,
): Promise<ResultadoDoReenvio> {
  const resultado: ResultadoDoReenvio = { enviados: 0, recusados: 0, semConexao: false }
  for (const envio of lerFila(armazenamento, usuarioId)) {
    if (envio.recusa) continue
    try {
      await enviar(envio)
      descartarEnvio(armazenamento, usuarioId, envio.chave)
      resultado.enviados++
    }
    catch (falha) {
      if (falhaDeConexao(falha)) {
        resultado.semConexao = true
        break
      }
      guardarEnvio(armazenamento, usuarioId, { ...envio, recusa: mensagemErro(falha) })
      resultado.recusados++
    }
  }
  return resultado
}

export function lerRascunho<T>(armazenamento: Armazenamento, usuarioId: string, nome: string): T | null {
  return lerJson<T | null>(armazenamento, chaveDoRascunho(usuarioId, nome), null)
}

export function gravarRascunho(armazenamento: Armazenamento, usuarioId: string, nome: string, dados: unknown) {
  gravarJson(armazenamento, chaveDoRascunho(usuarioId, nome), dados)
}

export function apagarRascunho(armazenamento: Armazenamento, usuarioId: string, nome: string) {
  armazenamento.removeItem(chaveDoRascunho(usuarioId, nome))
}

export function apagarDadosDoUsuario(armazenamento: Storage, usuarioId: string) {
  const meus = [chaveDaFila(usuarioId), chaveDoRascunho(usuarioId, '')]
  const remover: string[] = []
  for (let i = 0; i < armazenamento.length; i++) {
    const chave = armazenamento.key(i)
    if (chave && meus.some(prefixo => chave.startsWith(prefixo))) remover.push(chave)
  }
  for (const chave of remover) armazenamento.removeItem(chave)
}
