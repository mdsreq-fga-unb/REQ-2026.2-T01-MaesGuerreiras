import type { SolicitacaoExclusaoResposta } from '~/types/contratos'
import { falhaDaSolicitacao, validarRegistroSolicitacao, type RegistroSolicitacaoCorpo } from '~/utils/exclusao'
import { dataHojeBrasilia } from '~/utils/frequencias'

export default defineEventHandler(async (event): Promise<SolicitacaoExclusaoResposta> => {
  const sessao = await exigirOperacao(event, 'acompanhar_solicitacao_exclusao')
  const corpo = await readBody<RegistroSolicitacaoCorpo>(event)

  const falha = validarRegistroSolicitacao(corpo, dataHojeBrasilia())
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const cadastroId = (corpo.cadastroId as string).trim()
  const { data: cadastro } = await cliente
    .from(corpo.tipo === 'familia' ? 'familias' : 'participantes')
    .select('id')
    .eq('id', cadastroId)
    .maybeSingle()
  if (!cadastro) {
    throw falhaValidacao('cadastroId', 'Cadastro do titular não encontrado.')
  }

  const { data, error } = await cliente
    .from('solicitacoes_exclusao')
    .insert({
      familia_id: corpo.tipo === 'familia' ? cadastroId : null,
      participante_id: corpo.tipo === 'participante' ? cadastroId : null,
      recebida_em: corpo.recebidaEm as string,
      motivo: typeof corpo.motivo === 'string' ? corpo.motivo : null,
      registrada_por: sessao.id,
    })
    .select(SELECAO_SOLICITACAO)
    .single()

  if (error || !data) {
    const doBanco = falhaDaSolicitacao(error?.message)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível registrar a solicitação.' })
  }

  setResponseStatus(event, 201)
  return solicitacaoParaResposta(data as unknown as SolicitacaoComEtapas)
})
