import { dataIsoValida, type FalhaValidacao } from './familias'

export const ETAPAS_EXCLUSAO = ['recebida', 'em_analise', 'atendida', 'negada'] as const
export type EtapaExclusao = (typeof ETAPAS_EXCLUSAO)[number]

export const ROTULOS_ETAPA: Record<EtapaExclusao, string> = {
  recebida: 'Recebida',
  em_analise: 'Em análise',
  atendida: 'Atendida',
  negada: 'Negada',
}

export const PRAZO_RESPOSTA_DIAS = 15

const PROXIMAS: Record<EtapaExclusao, EtapaExclusao[]> = {
  recebida: ['em_analise', 'atendida', 'negada'],
  em_analise: ['atendida', 'negada'],
  atendida: [],
  negada: [],
}

export function etapaValida(valor: unknown): valor is EtapaExclusao {
  return typeof valor === 'string' && (ETAPAS_EXCLUSAO as readonly string[]).includes(valor)
}

export function proximasEtapas(atual: EtapaExclusao): EtapaExclusao[] {
  return PROXIMAS[atual]
}

export function respondida(etapa: EtapaExclusao): boolean {
  return etapa === 'atendida' || etapa === 'negada'
}

export type RegistroSolicitacaoCorpo = {
  tipo?: unknown
  cadastroId?: unknown
  recebidaEm?: unknown
  motivo?: unknown
}

export function validarRegistroSolicitacao(corpo: RegistroSolicitacaoCorpo | null | undefined, hoje: string): FalhaValidacao | null {
  if (!corpo || (corpo.tipo !== 'familia' && corpo.tipo !== 'participante')) {
    return { campo: 'tipo', mensagem: 'Informe se o titular é uma família ou um participante.' }
  }
  if (typeof corpo.cadastroId !== 'string' || !corpo.cadastroId.trim()) {
    return { campo: 'cadastroId', mensagem: 'Escolha o cadastro do titular.' }
  }
  if (typeof corpo.recebidaEm !== 'string' || !dataIsoValida(corpo.recebidaEm)) {
    return { campo: 'recebidaEm', mensagem: 'Informe a data em que a solicitação foi recebida.' }
  }
  if (corpo.recebidaEm > hoje) {
    return { campo: 'recebidaEm', mensagem: 'A data de recebimento não pode estar no futuro.' }
  }
  if (corpo.motivo != null && typeof corpo.motivo !== 'string') {
    return { campo: 'motivo', mensagem: 'O motivo deve ser um texto.' }
  }
  return null
}

export type EtapaCorpo = { etapa?: unknown, data?: unknown, justificativa?: unknown }

export function validarMudancaDeEtapa(
  corpo: EtapaCorpo | null | undefined,
  atual: { etapa: EtapaExclusao, etapaEm: string },
  hoje: string,
): FalhaValidacao | null {
  if (!corpo || !etapaValida(corpo.etapa)) {
    return { campo: 'etapa', mensagem: 'Escolha a nova etapa.' }
  }
  if (!proximasEtapas(atual.etapa).includes(corpo.etapa)) {
    return { campo: 'etapa', mensagem: respondida(atual.etapa) ? 'A solicitação já foi respondida e não muda de etapa.' : 'Essa mudança de etapa não é permitida.' }
  }
  if (typeof corpo.data !== 'string' || !dataIsoValida(corpo.data)) {
    return { campo: 'data', mensagem: 'Informe a data da etapa.' }
  }
  if (corpo.data > hoje) {
    return { campo: 'data', mensagem: 'A data da etapa não pode estar no futuro.' }
  }
  if (corpo.data < atual.etapaEm) {
    return { campo: 'data', mensagem: 'A data da etapa não pode ser anterior à etapa anterior.' }
  }
  if (corpo.etapa === 'negada' && (typeof corpo.justificativa !== 'string' || !corpo.justificativa.trim())) {
    return { campo: 'justificativa', mensagem: 'Informe a justificativa da negativa.' }
  }
  return null
}

export function validarAviso(
  data: unknown,
  atual: { etapa: EtapaExclusao, etapaEm: string, titularAvisadoEm: string | null },
  hoje: string,
): FalhaValidacao | null {
  if (!respondida(atual.etapa)) {
    return { campo: 'data', mensagem: 'Registre a resposta (atendida ou negada) antes do aviso ao titular.' }
  }
  if (atual.titularAvisadoEm) {
    return { campo: 'data', mensagem: 'O aviso ao titular já foi registrado.' }
  }
  if (typeof data !== 'string' || !dataIsoValida(data)) {
    return { campo: 'data', mensagem: 'Informe a data em que o titular foi avisado.' }
  }
  if (data > hoje) {
    return { campo: 'data', mensagem: 'A data do aviso não pode estar no futuro.' }
  }
  if (data < atual.etapaEm) {
    return { campo: 'data', mensagem: 'O aviso não pode ser anterior à resposta.' }
  }
  return null
}

function somarDias(iso: string, dias: number): string {
  const data = new Date(`${iso}T12:00:00Z`)
  data.setUTCDate(data.getUTCDate() + dias)
  return data.toISOString().slice(0, 10)
}

export function prazoDeResposta(recebidaEm: string): string {
  return somarDias(recebidaEm, PRAZO_RESPOSTA_DIAS)
}

export type SituacaoPrazo = 'no_prazo' | 'atrasada' | 'avisado_no_prazo' | 'avisado_fora_do_prazo'

export function situacaoDoPrazo(solicitacao: { recebidaEm: string, titularAvisadoEm: string | null }, hoje: string): SituacaoPrazo {
  const prazo = prazoDeResposta(solicitacao.recebidaEm)
  if (solicitacao.titularAvisadoEm) {
    return solicitacao.titularAvisadoEm <= prazo ? 'avisado_no_prazo' : 'avisado_fora_do_prazo'
  }
  return hoje > prazo ? 'atrasada' : 'no_prazo'
}

export const ROTULOS_PRAZO: Record<SituacaoPrazo, string> = {
  no_prazo: 'No prazo',
  atrasada: 'Prazo vencido',
  avisado_no_prazo: 'Avisado no prazo',
  avisado_fora_do_prazo: 'Avisado fora do prazo',
}

export const FALHAS_DA_SOLICITACAO: Array<[string, FalhaValidacao]> = [
  ['a solicitação precisa de um titular cadastrado', { campo: 'cadastroId', mensagem: 'Escolha o cadastro do titular.' }],
  ['a data de recebimento não pode estar no futuro', { campo: 'recebidaEm', mensagem: 'A data de recebimento não pode estar no futuro.' }],
  ['mudança de etapa não permitida', { campo: 'etapa', mensagem: 'Essa mudança de etapa não é permitida.' }],
  ['a data da etapa não pode ser anterior à etapa anterior', { campo: 'data', mensagem: 'A data da etapa não pode ser anterior à etapa anterior.' }],
  ['a data da etapa não pode estar no futuro', { campo: 'data', mensagem: 'A data da etapa não pode estar no futuro.' }],
  ['o aviso ao titular já foi registrado', { campo: 'data', mensagem: 'O aviso ao titular já foi registrado.' }],
  ['a data do aviso não pode estar no futuro', { campo: 'data', mensagem: 'A data do aviso não pode estar no futuro.' }],
  ['solicitacao_negada_com_justificativa', { campo: 'justificativa', mensagem: 'Informe a justificativa da negativa.' }],
  ['solicitacao_aviso_na_resposta', { campo: 'data', mensagem: 'O aviso não pode ser anterior à resposta.' }],
]

export function falhaDaSolicitacao(mensagemDoBanco: string | undefined | null): FalhaValidacao | null {
  if (!mensagemDoBanco) return null
  return FALHAS_DA_SOLICITACAO.find(([trecho]) => mensagemDoBanco.includes(trecho))?.[1] ?? null
}
