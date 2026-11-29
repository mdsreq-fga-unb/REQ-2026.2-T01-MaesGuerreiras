import type { RelatorioFrequenciaTurma } from '~/types/contratos'
import { resumirFrequencia, situacaoDoRegistro, validarPeriodo } from '~/utils/relatorios'

type LinhaFrequencia = {
  chamada_id: string
  participante_id: string
  presente: boolean
  justificada: boolean
  participantes: { nome: string } | null
}

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

export default defineEventHandler(async (event): Promise<RelatorioFrequenciaTurma> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'gerar_relatorio')
  const query = getQuery(event)
  const turmaId = texto(query.turmaId)
  const chamadaId = texto(query.chamadaId)
  const inicio = texto(query.inicio)
  const fim = texto(query.fim)

  if (!turmaId) {
    throw falhaValidacao('turmaId', 'Selecione a turma.')
  }
  const falha = validarPeriodo(inicio, fim)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const { data: turma } = await cliente.from('turmas').select('id, atividade').eq('id', turmaId).maybeSingle()
  if (!turma) {
    throw falhaValidacao('turmaId', 'Turma não encontrada.')
  }

  let consultaChamadas = cliente
    .from('chamadas')
    .select('id, data_encontro')
    .eq('turma_id', turmaId)
    .order('data_encontro', { ascending: true })
  if (chamadaId) consultaChamadas = consultaChamadas.eq('id', chamadaId)
  if (inicio) consultaChamadas = consultaChamadas.gte('data_encontro', inicio)
  if (fim) consultaChamadas = consultaChamadas.lte('data_encontro', fim)

  const { data: chamadas, error: erroChamadas } = await consultaChamadas
  if (erroChamadas) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível gerar o relatório de frequência.' })
  }

  const encontros = (chamadas ?? []).map(c => ({ chamadaId: c.id, data: c.data_encontro }))
  if (!encontros.length) {
    return { turma, encontros: [], participantes: [] }
  }

  const { data: frequencias, error } = await cliente
    .from('frequencias')
    .select('chamada_id, participante_id, presente, justificada, participantes (nome)')
    .in('chamada_id', encontros.map(e => e.chamadaId))

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível gerar o relatório de frequência.' })
  }

  const porParticipante = new Map<string, { nome: string, linhas: LinhaFrequencia[] }>()
  for (const linha of (frequencias ?? []) as unknown as LinhaFrequencia[]) {
    const atual = porParticipante.get(linha.participante_id) ?? { nome: linha.participantes?.nome ?? 'Participante', linhas: [] }
    atual.linhas.push(linha)
    porParticipante.set(linha.participante_id, atual)
  }

  const participantes = [...porParticipante.entries()]
    .map(([id, { nome, linhas }]) => ({
      id,
      nome,
      ...resumirFrequencia(linhas),
      registros: Object.fromEntries(linhas.map(l => [l.chamada_id, situacaoDoRegistro(l)])),
    }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))

  setHeader(event, 'Server-Timing', `relatorio;dur=${Math.round(performance.now() - t0)}`)
  return {
    turma,
    encontros: encontros.filter(e => participantes.some(p => p.registros[e.chamadaId])),
    participantes,
  }
})
