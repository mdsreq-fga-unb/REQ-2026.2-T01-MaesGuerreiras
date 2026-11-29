import type { FrequenciaHistoricoItemResposta } from '~/types/contratos'

type FrequenciaHistoricoLinha = {
  id: string
  chamada_id: string
  participante_id: string
  presente: boolean
  justificada: boolean
  motivo_justificativa: string | null
  registrado_em: string
  atualizado_em: string
  chamadas: {
    id: string
    turma_id: string
    data_encontro: string
    turmas: {
      id: string
      atividade: string
    } | null
  } | null
}

export default defineEventHandler(async (event): Promise<FrequenciaHistoricoItemResposta[]> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'consultar_frequencia')
  const participanteId = getRouterParam(event, 'id')
  if (!participanteId) {
    throw createError({ statusCode: 400, statusMessage: 'ID do participante obrigatório.' })
  }

  const query = getQuery(event)
  const turmaId = typeof query.turmaId === 'string' ? query.turmaId.trim() : ''
  const dataInicio = typeof query.dataInicio === 'string' ? query.dataInicio.trim() : ''
  const dataFim = typeof query.dataFim === 'string' ? query.dataFim.trim() : ''

  const cliente = await dbUsuario(event)

  let consulta = cliente
    .from('frequencias')
    .select(`
      id,
      chamada_id,
      participante_id,
      presente,
      justificada,
      motivo_justificativa,
      registrado_em,
      atualizado_em,
      chamadas!inner (
        id,
        turma_id,
        data_encontro,
        turmas (
          id,
          atividade
        )
      )
    `)
    .eq('participante_id', participanteId)

  if (turmaId) {
    consulta = consulta.eq('chamadas.turma_id', turmaId)
  }
  if (dataInicio) {
    consulta = consulta.gte('chamadas.data_encontro', dataInicio)
  }
  if (dataFim) {
    consulta = consulta.lte('chamadas.data_encontro', dataFim)
  }

  const { data, error } = await consulta
  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar o histórico de frequência.' })
  }

  const linhas = (data || []) as unknown as FrequenciaHistoricoLinha[]

  const frequenciaIds = linhas.map(f => f.id)
  const motivosPorFrequencia = new Map<string, string>()

  if (frequenciaIds.length > 0) {
    const { data: alteracoes, error: erroAlteracoes } = await cliente
      .from('frequencias_alteracoes')
      .select('frequencia_id, motivo, alterado_em')
      .in('frequencia_id', frequenciaIds)
      .not('motivo', 'is', null)
      .order('alterado_em', { ascending: false })

    if (erroAlteracoes) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Não foi possível consultar os motivos das correções de frequência.',
      })
    }

    for (const alteracao of alteracoes || []) {
      if (!motivosPorFrequencia.has(alteracao.frequencia_id) && alteracao.motivo) {
        motivosPorFrequencia.set(alteracao.frequencia_id, alteracao.motivo)
      }
    }
  }

  const duracao = Math.round(performance.now() - t0)
  setHeader(event, 'Server-Timing', `frequencia;dur=${duracao}`)

  return linhas.map(f => ({
    frequenciaId: f.id,
    chamadaId: f.chamada_id,
    turmaId: f.chamadas?.turma_id ?? '',
    atividade: f.chamadas?.turmas?.atividade ?? 'Atividade',
    dataEncontro: f.chamadas?.data_encontro ?? '',
    presente: f.presente,
    justificada: f.justificada,
    motivoJustificativa: f.motivo_justificativa,
    motivoCorrecao: motivosPorFrequencia.get(f.id) ?? null,
    registradoEm: f.registrado_em,
    atualizadoEm: f.atualizado_em,
  }))
})
