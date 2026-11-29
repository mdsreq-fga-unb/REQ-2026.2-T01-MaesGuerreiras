import type {
  AtividadeAtualizacaoCorpo,
  AtividadeResposta,
} from '~/types/contratos'
import { validarAtividade } from '~/utils/atividades'
import { atividadeParaResposta } from '~~/server/utils/atividades'

export default defineEventHandler(async (event): Promise<AtividadeResposta> => {
  // RF04: somente a Coordenação pode atualizar atividades.
  await exigirOperacao(event, 'atualizar_atividade')

  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Informe o identificador da atividade.',
    })
  }

  const corpo = await readBody<AtividadeAtualizacaoCorpo>(event)

  const falha = validarAtividade(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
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
      statusMessage: 'Não é possível atualizar uma atividade cancelada.',
    })
  }

  const { data, error } = await cliente
    .from('atividades')
    .update({
      titulo: corpo.titulo.trim(),
      tipo: corpo.tipo.trim(),
      data: corpo.data,
      horario: corpo.horario.trim(),
      local: corpo.local.trim(),
      publico: corpo.publico.trim(),
    })
    .eq('id', id)
    .is('cancelada_em', null)
    .select()
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível atualizar a atividade.',
    })
  }

  if (!data) {
    throw createError({
      statusCode: 409,
      statusMessage: 'A atividade não está mais disponível para atualização.',
    })
  }

  return atividadeParaResposta(data)
})
