import { dataIsoValida, type FalhaValidacao } from './familias'

export type TurmaEntrada = {
  atividade?: string
  dataInicio?: string
  dataTermino?: string
  diasSemana?: string[]
  horario?: string
  vagas?: number
}

export type InscricaoEntrada = {
  turmaId?: string
  participanteId?: string
}

export function validarTurma(entrada: TurmaEntrada | null | undefined): FalhaValidacao | null {
  if (!entrada || typeof entrada !== 'object') {
    return { campo: 'atividade', mensagem: 'Informe os dados da turma.' }
  }
  if (!entrada.atividade?.trim()) {
    return { campo: 'atividade', mensagem: 'Informe a atividade da turma.' }
  }
  if (!dataIsoValida(entrada.dataInicio)) {
    return { campo: 'dataInicio', mensagem: 'Informe uma data de início válida no formato AAAA-MM-DD.' }
  }
  if (!dataIsoValida(entrada.dataTermino)) {
    return { campo: 'dataTermino', mensagem: 'Informe uma data de término válida no formato AAAA-MM-DD.' }
  }
  // RN09: término deve ser posterior ao início
  if (entrada.dataTermino! <= entrada.dataInicio!) {
    return {
      campo: 'dataTermino',
      mensagem: 'A data de término da turma deve ser posterior à data de início (RN09).',
    }
  }
  if (!Array.isArray(entrada.diasSemana) || entrada.diasSemana.length === 0 || entrada.diasSemana.some(d => !d?.trim())) {
    return { campo: 'diasSemana', mensagem: 'Informe ao menos um dia da semana para os encontros.' }
  }
  if (!entrada.horario?.trim()) {
    return { campo: 'horario', mensagem: 'Informe o horário dos encontros.' }
  }
  if (entrada.vagas === undefined || entrada.vagas === null || !Number.isInteger(entrada.vagas) || entrada.vagas <= 0) {
    return { campo: 'vagas', mensagem: 'Informe uma quantidade de vagas válida (maior que zero).' }
  }
  return null
}

export type FilaDaTurma = {
  primeiro: string | null
  podeConfirmar: boolean
}

export function validarInscricao(
  entrada: InscricaoEntrada | null | undefined,
  participante: { situacao: string } | null | undefined,
  turma: { vagas: number } | null | undefined,
  totalInscritosAtivos: number,
  fila: FilaDaTurma = { primeiro: null, podeConfirmar: false },
): FalhaValidacao | null {
  if (!entrada || typeof entrada !== 'object') {
    return { campo: 'turmaId', mensagem: 'Informe os dados da inscrição.' }
  }
  if (!entrada.turmaId?.trim()) {
    return { campo: 'turmaId', mensagem: 'Informe a turma.' }
  }
  if (!entrada.participanteId?.trim()) {
    return { campo: 'participanteId', mensagem: 'Informe o participante.' }
  }
  if (!participante) {
    return { campo: 'participanteId', mensagem: 'Participante não encontrado.' }
  }
  // RN12: Só participante ativo é inscrito
  if (participante.situacao !== 'ativo') {
    return {
      campo: 'participanteId',
      mensagem: 'Participante inativo não pode ser inscrito em turma (RN12).',
    }
  }
  if (!turma) {
    return { campo: 'turmaId', mensagem: 'Turma não encontrada.' }
  }
  // RN12: Só em turma com vaga
  if (totalInscritosAtivos >= turma.vagas) {
    return {
      campo: 'turmaId',
      mensagem: `A turma está cheia. Não há vagas disponíveis no momento (${totalInscritosAtivos}/${turma.vagas}). O participante pode ser registrado na lista de espera.`,
    }
  }
  if (fila.primeiro && !fila.podeConfirmar) {
    return {
      campo: 'participanteId',
      mensagem: 'Há participantes na lista de espera desta turma. A Coordenação confirma a inscrição pela ordem da fila (RN14).',
    }
  }
  if (fila.primeiro && fila.primeiro !== entrada.participanteId) {
    return {
      campo: 'participanteId',
      mensagem: 'A vaga é do primeiro participante da lista de espera (RN14).',
    }
  }
  return null
}

export const MOTIVOS_CANCELAMENTO = [
  { valor: 'desistencia', rotulo: 'Desistência' },
  { valor: 'mudanca_endereco', rotulo: 'Mudança de endereço' },
  { valor: 'conflito_horario', rotulo: 'Conflito de horário' },
  { valor: 'desligamento', rotulo: 'Desligamento da associação' },
  { valor: 'outro', rotulo: 'Outro' },
] as const

export type MotivoCancelamento = typeof MOTIVOS_CANCELAMENTO[number]['valor']

export function rotuloDoMotivo(motivo: string | null | undefined): string {
  return MOTIVOS_CANCELAMENTO.find(m => m.valor === motivo)?.rotulo ?? 'Motivo não informado'
}

export function validarCancelamento(entrada: { motivo?: string | null, detalhe?: string | null } | null | undefined): FalhaValidacao | null {
  if (!entrada?.motivo) {
    return { campo: 'motivo', mensagem: 'Selecione o motivo do cancelamento (RN13).' }
  }
  if (!MOTIVOS_CANCELAMENTO.some(m => m.valor === entrada.motivo)) {
    return { campo: 'motivo', mensagem: 'Selecione um motivo da lista (RN13).' }
  }
  if (entrada.motivo === 'outro' && !entrada.detalhe?.trim()) {
    return { campo: 'detalhe', mensagem: 'Explique o motivo quando a opção for "Outro" (RN13).' }
  }
  return null
}

export function validarEncerramento(
  entrada: { data?: string | null, motivo?: string | null } | null | undefined,
  turma: { dataInicio: string, dataTermino: string },
  hoje: string,
): FalhaValidacao | null {
  if (!dataIsoValida(entrada?.data)) {
    return { campo: 'data', mensagem: 'Informe a data do encerramento.' }
  }
  const data = entrada!.data!
  if (data < turma.dataInicio) {
    return { campo: 'data', mensagem: 'A data do encerramento não pode ser anterior ao início da turma.' }
  }
  if (data > hoje) {
    return { campo: 'data', mensagem: 'A data do encerramento não pode estar no futuro.' }
  }
  if (encerramentoAntecipado(data, turma) && !entrada?.motivo?.trim()) {
    return { campo: 'motivo', mensagem: 'O encerramento antes da data de término prevista exige o motivo (RN11).' }
  }
  return null
}

export function encerramentoAntecipado(data: string, turma: { dataTermino: string }): boolean {
  return data < turma.dataTermino
}

export function validarReducaoDeVagas(vagas: number, totalInscritos: number): FalhaValidacao | null {
  if (vagas >= totalInscritos) return null
  const inscritos = totalInscritos === 1 ? '1 inscrito' : `${totalInscritos} inscritos`
  return { campo: 'vagas', mensagem: `A turma tem ${inscritos}. As vagas não podem ficar abaixo disso (RN10).` }
}

export function vagasLivres(turma: { vagas: number, totalInscritos: number }): number {
  return Math.max(0, turma.vagas - turma.totalInscritos)
}

export function avisoDaListaDeEspera(turma: { vagas: number, totalInscritos: number, aguardando: number }): string | null {
  const livres = vagasLivres(turma)
  if (!livres || !turma.aguardando) return null
  const vagas = livres === 1 ? '1 vaga livre' : `${livres} vagas livres`
  const pessoas = turma.aguardando === 1 ? '1 participante aguardando' : `${turma.aguardando} participantes aguardando`
  return `${vagas} e ${pessoas} na lista de espera. Confirme a inscrição pela ordem da fila.`
}

const FALHAS_DO_BANCO: Array<[string, FalhaValidacao]> = [
  ['turma cheia', { campo: 'turmaId', mensagem: 'A turma está cheia. O participante pode ser registrado na lista de espera.' }],
  ['participante inativo', { campo: 'participanteId', mensagem: 'Participante inativo não pode ser inscrito nem entrar na lista de espera (RN12).' }],
  ['só a coordenação confirma', { campo: 'participanteId', mensagem: 'Há participantes na lista de espera desta turma. A Coordenação confirma a inscrição pela ordem da fila (RN14).' }],
  ['primeiro da fila', { campo: 'participanteId', mensagem: 'A vaga é do primeiro participante da lista de espera (RN14).' }],
  ['já inscrito', { campo: 'participanteId', mensagem: 'O participante já está inscrito nesta turma.' }],
  ['a turma tem vaga', { campo: 'turmaId', mensagem: 'A turma tem vaga. Faça a inscrição direto, sem lista de espera.' }],
  ['inscricao_ativa_unica', { campo: 'participanteId', mensagem: 'O participante já está inscrito nesta turma.' }],
  ['lista_espera_aguardando_unica', { campo: 'participanteId', mensagem: 'O participante já está na lista de espera desta turma.' }],
  ['inscrição cancelada', { campo: 'inscricaoId', mensagem: 'A inscrição já foi cancelada.' }],
  ['já encerrado', { campo: 'listaEsperaId', mensagem: 'Este registro já saiu da lista de espera.' }],
  ['turma encerrada', { campo: 'turmaId', mensagem: 'A turma está encerrada e não recebe novas inscrições, lista de espera, chamadas nem alterações.' }],
  ['data de encerramento não pode estar no futuro', { campo: 'data', mensagem: 'A data do encerramento não pode estar no futuro.' }],
  ['turma_encerramento_coerente', { campo: 'motivo', mensagem: 'O encerramento antes da data de término prevista exige o motivo (RN11).' }],
  ['vagas abaixo dos inscritos', { campo: 'vagas', mensagem: 'As vagas não podem ficar abaixo do número de inscritos (RN10).' }],
  ['turma_termino_apos_inicio', { campo: 'dataTermino', mensagem: 'A data de término da turma deve ser posterior à data de início (RN09).' }],
]

export function falhaDoBanco(erro: { message?: string, details?: string } | null | undefined): FalhaValidacao | null {
  const texto = `${erro?.message ?? ''} ${erro?.details ?? ''}`
  return FALHAS_DO_BANCO.find(([trecho]) => texto.includes(trecho))?.[1] ?? null
}
