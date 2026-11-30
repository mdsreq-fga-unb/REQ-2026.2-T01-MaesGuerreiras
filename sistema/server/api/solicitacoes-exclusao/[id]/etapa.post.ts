import type { SolicitacaoExclusaoResposta } from '~/types/contratos'
import { falhaDaSolicitacao, validarMudancaDeEtapa, type EtapaCorpo, type EtapaExclusao } from '~/utils/exclusao'
import { dataHojeBrasilia } from '~/utils/frequencias'

export default defineEventHandler(async (event): Promise<SolicitacaoExclusaoResposta> => {
  await exigirOperacao(event, 'acompanhar_solicitacao_exclusao')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw falhaValidacao('id', 'Informe a solicitação.')
  }
  const corpo = await readBody<EtapaCorpo>(event)

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('solicitacoes_exclusao')
    .select('id, etapa, etapa_em')
    .eq('id', id)
    .maybeSingle()
  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Solicitação não encontrada.' })
  }

  const falha = validarMudancaDeEtapa(corpo, { etapa: atual.etapa as EtapaExclusao, etapaEm: atual.etapa_em }, dataHojeBrasilia())
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const { data, error } = await cliente
    .from('solicitacoes_exclusao')
    .update({
      etapa: corpo.etapa as EtapaExclusao,
      etapa_em: corpo.data as string,
      justificativa_negativa: corpo.etapa === 'negada' ? (corpo.justificativa as string).trim() : null,
    })
    .eq('id', id)
    .eq('etapa', atual.etapa)
    .select(SELECAO_SOLICITACAO)
    .single()

  if (error || !data) {
    const doBanco = falhaDaSolicitacao(error?.message)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível registrar a etapa.' })
  }

  return solicitacaoParaResposta(data as unknown as SolicitacaoComEtapas)
})
