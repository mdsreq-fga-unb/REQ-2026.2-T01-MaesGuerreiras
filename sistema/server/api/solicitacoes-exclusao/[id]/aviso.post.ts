import type { SolicitacaoExclusaoResposta } from '~/types/contratos'
import { falhaDaSolicitacao, validarAviso, type EtapaExclusao } from '~/utils/exclusao'
import { dataHojeBrasilia } from '~/utils/frequencias'

export default defineEventHandler(async (event): Promise<SolicitacaoExclusaoResposta> => {
  await exigirOperacao(event, 'acompanhar_solicitacao_exclusao')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw falhaValidacao('id', 'Informe a solicitação.')
  }
  const corpo = await readBody<{ data?: unknown }>(event)

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('solicitacoes_exclusao')
    .select('id, etapa, etapa_em, titular_avisado_em')
    .eq('id', id)
    .maybeSingle()
  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Solicitação não encontrada.' })
  }

  const falha = validarAviso(corpo?.data, {
    etapa: atual.etapa as EtapaExclusao,
    etapaEm: atual.etapa_em,
    titularAvisadoEm: atual.titular_avisado_em,
  }, dataHojeBrasilia())
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const { data, error } = await cliente
    .from('solicitacoes_exclusao')
    .update({ titular_avisado_em: corpo.data as string })
    .eq('id', id)
    .is('titular_avisado_em', null)
    .select(SELECAO_SOLICITACAO)
    .single()

  if (error || !data) {
    const doBanco = falhaDaSolicitacao(error?.message)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível registrar o aviso ao titular.' })
  }

  return solicitacaoParaResposta(data as unknown as SolicitacaoComEtapas)
})
