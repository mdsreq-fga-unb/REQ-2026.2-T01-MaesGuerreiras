import type { AtividadeResposta } from '~/types/contratos'
import { atividadeParaResposta } from '~~/server/utils/atividades'

export default defineEventHandler(async (event): Promise<AtividadeResposta> => {
  // RF04: somente a Coordenação pode cancelar atividades.
  const sessao = await exigirOperacao(event, 'cancelar_atividade')

  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Informe o identificador da atividade.',
    })
  }

  const cliente = await dbUsuario(event)

  const { data: existente, error: erroBusca } = await cliente
    .from('atividades')
    .select('id, cancelada_em')
    .eq('id', id)
    .maybeSingle()

  if (erroBusca) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível consultar a atividade.',
    })
  }

  if (!existente) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Atividade não encontrada.',
    })
  }

  if (existente.cancelada_em) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Esta atividade já foi cancelada.',
    })
  }

  const { data, error } = await cliente
    .from('atividades')
    .update({
      cancelada_em: new Date().toISOString(),
      cancelada_por: sessao.id,
    })
    .eq('id', id)
    .is('cancelada_em', null)
    .select()
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível cancelar a atividade.',
    })
  }

  if (!data) {
    throw createError({
      statusCode: 409,
      statusMessage: 'A atividade não está mais disponível para cancelamento.',
    })
  }

  return atividadeParaResposta(data)
})
