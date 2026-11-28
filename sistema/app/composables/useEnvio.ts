import {
  apagarDadosDoUsuario,
  apagarRascunho,
  descartarEnvio,
  falhaDeConexao,
  gravarRascunho,
  guardarEnvio,
  lerFila,
  lerRascunho,
  reenviarFila,
  type EnvioPendente,
} from '~/utils/envio'

const INTERVALO_DE_REENVIO = 30_000

function armazenamento(): Storage | null {
  if (!import.meta.client) return null
  try {
    return window.localStorage
  }
  catch {
    return null
  }
}

export function useEnvio() {
  const usuarioId = useState<string | null>('envio-usuario', () => null)
  const fila = useState<EnvioPendente[]>('envio-fila', () => [])
  const semConexao = useState('envio-sem-conexao', () => false)
  const reenviando = useState('envio-reenviando', () => false)
  const enviados = useState('envio-enviados', () => 0)
  const iniciado = useState('envio-iniciado', () => false)

  function recarregarFila() {
    const local = armazenamento()
    fila.value = local && usuarioId.value ? lerFila(local, usuarioId.value) : []
  }

  async function reenviar() {
    const local = armazenamento()
    if (!local || !usuarioId.value || reenviando.value) return
    if (!lerFila(local, usuarioId.value).some(envio => !envio.recusa)) return
    reenviando.value = true
    try {
      const resultado = await reenviarFila(local, usuarioId.value, envio =>
        $fetch(envio.url, { method: 'POST', body: envio.corpo }))
      semConexao.value = resultado.semConexao
      if (resultado.enviados) enviados.value += resultado.enviados
    }
    finally {
      reenviando.value = false
      recarregarFila()
    }
  }

  function iniciar(id: string) {
    usuarioId.value = id
    recarregarFila()
    if (!import.meta.client || iniciado.value) return
    iniciado.value = true
    semConexao.value = !navigator.onLine
    window.addEventListener('online', () => {
      semConexao.value = false
      reenviar()
    })
    window.addEventListener('offline', () => {
      semConexao.value = true
    })
    window.setInterval(reenviar, INTERVALO_DE_REENVIO)
    reenviar()
  }

  async function enviarOuGuardar<T>(envio: Omit<EnvioPendente, 'criadoEm'>): Promise<{ guardado: false, resposta: T } | { guardado: true }> {
    try {
      const resposta = await $fetch(envio.url, { method: 'POST', body: envio.corpo }) as T
      semConexao.value = false
      return { guardado: false, resposta }
    }
    catch (falha) {
      const local = armazenamento()
      const offline = import.meta.client && !navigator.onLine
      if (!local || !usuarioId.value || !falhaDeConexao(falha, offline)) throw falha
      guardarEnvio(local, usuarioId.value, { ...envio, criadoEm: new Date().toISOString() })
      semConexao.value = true
      recarregarFila()
      return { guardado: true }
    }
  }

  function descartar(chave: string) {
    const local = armazenamento()
    if (!local || !usuarioId.value) return
    descartarEnvio(local, usuarioId.value, chave)
    recarregarFila()
  }

  function rascunho<T>(nome: string) {
    return {
      ler(): T | null {
        const local = armazenamento()
        return local && usuarioId.value ? lerRascunho<T>(local, usuarioId.value, nome) : null
      },
      gravar(dados: T) {
        const local = armazenamento()
        if (local && usuarioId.value) gravarRascunho(local, usuarioId.value, nome, dados)
      },
      apagar() {
        const local = armazenamento()
        if (local && usuarioId.value) apagarRascunho(local, usuarioId.value, nome)
      },
    }
  }

  function limparAoSair() {
    const local = armazenamento()
    if (local && usuarioId.value) apagarDadosDoUsuario(local, usuarioId.value)
    fila.value = []
    usuarioId.value = null
  }

  return { fila, semConexao, reenviando, enviados, iniciar, reenviar, enviarOuGuardar, descartar, rascunho, limparAoSair }
}
