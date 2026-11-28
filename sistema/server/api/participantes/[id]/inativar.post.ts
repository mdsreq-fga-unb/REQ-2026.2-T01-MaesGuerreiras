import type { InativacaoParticipanteResposta } from '~/types/contratos'
import { falhaDoParticipante } from '~/utils/familias'

export default defineEventHandler(async (event): Promise<InativacaoParticipanteResposta> => {
  await exigirOperacao(event, 'inativar_participante')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID do participante obrigatório.' })
  }

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('participantes')
    .select('id, situacao')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Participante não encontrado.' })
  }
  if (atual.situacao !== 'ativo') {
    throw falhaValidacao('situacao', 'O participante já está inativo.')
  }

  const { data, error } = await cliente
    .from('participantes')
    .update({ situacao: 'inativo' })
    .eq('id', id)
    .eq('situacao', 'ativo')
    .select('id, inativado_em')
    .single()

  if (error || !data?.inativado_em) {
    const doBanco = falhaDoParticipante(error)
    if (doBanco) throw createError({ statusCode: doBanco.status, statusMessage: doBanco.mensagem, data: { campo: doBanco.campo } })
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível inativar o participante.' })
  }

  const [canceladas, filas] = await Promise.all([
    cliente
      .from('inscricoes')
      .select('turmas (id, atividade)')
      .eq('participante_id', id)
      .eq('motivo_cancelamento', 'desligamento')
      .eq('cancelada_em', data.inativado_em),
    cliente
      .from('lista_espera')
      .select('*', { count: 'exact', head: true })
      .eq('participante_id', id)
      .eq('situacao', 'retirado')
      .eq('encerrado_em', data.inativado_em),
  ])

  const turmas = (canceladas.data ?? []) as unknown as Array<{ turmas: { id: string, atividade: string } | null }>

  return {
    id: data.id,
    situacao: 'inativo',
    inativadoEm: data.inativado_em,
    turmasCanceladas: turmas.flatMap(i => i.turmas ? [{ id: i.turmas.id, atividade: i.turmas.atividade }] : []),
    filasRetiradas: filas.count ?? 0,
  }
})
