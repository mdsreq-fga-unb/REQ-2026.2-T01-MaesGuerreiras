import { dataIsoValida, type FalhaValidacao } from './familias'

export function validarPeriodo(inicio: string | null | undefined, fim: string | null | undefined): FalhaValidacao | null {
  if (inicio && !dataIsoValida(inicio)) {
    return { campo: 'inicio', mensagem: 'Informe uma data de início válida.' }
  }
  if (fim && !dataIsoValida(fim)) {
    return { campo: 'fim', mensagem: 'Informe uma data de fim válida.' }
  }
  if (inicio && fim && inicio > fim) {
    return { campo: 'fim', mensagem: 'A data de fim não pode ser anterior à de início.' }
  }
  return null
}

export type ItemRecebido = {
  categoriaId: string
  categoria: string
  unidade: string
  quantidade: number
}

export type TotalPorCategoria = {
  categoriaId: string
  categoria: string
  unidade: string
  quantidade: number
}

export function totaisPorCategoria(itens: ItemRecebido[]): TotalPorCategoria[] {
  const totais = new Map<string, TotalPorCategoria>()
  for (const item of itens) {
    const atual = totais.get(item.categoriaId)
    if (atual) atual.quantidade = Math.round((atual.quantidade + item.quantidade) * 1000) / 1000
    else totais.set(item.categoriaId, { ...item })
  }
  return [...totais.values()].sort((a, b) => a.categoria.localeCompare(b.categoria, 'pt-BR'))
}

export type SituacaoFrequencia = 'presente' | 'falta' | 'justificada'

export function situacaoDoRegistro(registro: { presente: boolean, justificada: boolean }): SituacaoFrequencia {
  if (registro.presente) return 'presente'
  return registro.justificada ? 'justificada' : 'falta'
}

export type ResumoFrequencia = { presencas: number, faltas: number, justificadas: number }

export function resumirFrequencia(registros: Array<{ presente: boolean, justificada: boolean }>): ResumoFrequencia {
  const resumo: ResumoFrequencia = { presencas: 0, faltas: 0, justificadas: 0 }
  for (const registro of registros) {
    const situacao = situacaoDoRegistro(registro)
    if (situacao === 'presente') resumo.presencas++
    else if (situacao === 'falta') resumo.faltas++
    else resumo.justificadas++
  }
  return resumo
}

export const LIMITE_FALTAS_SEGUIDAS = 3

export function faltasSeguidasSemJustificativa(registros: Array<{ data: string, presente: boolean, justificada: boolean }>): number {
  let seguidas = 0
  for (const registro of [...registros].sort((a, b) => b.data.localeCompare(a.data))) {
    if (situacaoDoRegistro(registro) !== 'falta') break
    seguidas++
  }
  return seguidas
}

export function atingiuLimiteDeFaltas(
  registros: Array<{ data: string, presente: boolean, justificada: boolean }>,
  limite: number = LIMITE_FALTAS_SEGUIDAS,
): boolean {
  return faltasSeguidasSemJustificativa(registros) >= limite
}
