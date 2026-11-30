import type { SolicitacaoExclusaoResposta } from '~/types/contratos'

export default defineEventHandler(async (event): Promise<SolicitacaoExclusaoResposta[]> => {
  await exigirOperacao(event, 'acompanhar_solicitacao_exclusao')
  const cliente = await dbUsuario(event)

  const { data, error } = await cliente
    .from('solicitacoes_exclusao')
    .select(SELECAO_SOLICITACAO)
    .order('recebida_em', { ascending: false })
    .order('registrada_em', { ascending: false })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar as solicitações de exclusão.' })
  }

  return ((data ?? []) as unknown as SolicitacaoComEtapas[]).map(solicitacaoParaResposta)
})
