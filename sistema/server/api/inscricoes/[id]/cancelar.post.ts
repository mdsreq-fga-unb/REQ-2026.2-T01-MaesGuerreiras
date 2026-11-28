import type { CancelamentoCorpo, CancelamentoResposta } from '~/types/contratos'
import { falhaDoBanco, validarCancelamento } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<CancelamentoResposta> => {
  const sessao = await exigirOperacao(event, 'cancelar_inscricao')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID da inscrição obrigatório.' })
  }

  const corpo = await readBody<CancelamentoCorpo>(event)
  const falha = validarCancelamento(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const { data: inscricao } = await cliente
    .from('inscricoes')
    .select('id, situacao')
    .eq('id', id)
    .maybeSingle()

  if (!inscricao) {
    throw createError({ statusCode: 404, statusMessage: 'Inscrição não encontrada.' })
  }
  if (inscricao.situacao !== 'ativa') {
    throw falhaValidacao('inscricaoId', 'A inscrição já foi cancelada.')
  }

  const { data, error } = await cliente
    .from('inscricoes')
    .update({
      situacao: 'cancelada',
      motivo_cancelamento: corpo.motivo,
      motivo_detalhe: corpo.motivo === 'outro' ? corpo.detalhe!.trim() : corpo.detalhe?.trim() || null,
      cancelada_por: sessao.id,
      cancelada_em: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('situacao', 'ativa')
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoBanco(error)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível cancelar a inscrição.' })
  }

  const { count } = await cliente
    .from('lista_espera')
    .select('*', { count: 'exact', head: true })
    .eq('turma_id', data.turma_id)
    .eq('situacao', 'aguardando')

  return {
    id: data.id,
    turmaId: data.turma_id,
    participanteId: data.participante_id,
    motivo: data.motivo_cancelamento!,
    detalhe: data.motivo_detalhe,
    canceladaEm: data.cancelada_em!,
    aguardando: count ?? 0,
  }
})
