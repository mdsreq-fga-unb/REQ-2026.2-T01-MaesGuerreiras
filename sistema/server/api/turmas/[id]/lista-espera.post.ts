import type { ListaEsperaCorpo, ListaEsperaResposta } from '~/types/contratos'
import { falhaDoBanco } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<ListaEsperaResposta> => {
  const sessao = await exigirOperacao(event, 'registrar_lista_espera')
  const turmaId = getRouterParam(event, 'id')
  if (!turmaId) {
    throw createError({ statusCode: 400, statusMessage: 'ID da turma obrigatório.' })
  }

  const corpo = await readBody<ListaEsperaCorpo>(event)
  if (!corpo?.participanteId?.trim()) {
    throw falhaValidacao('participanteId', 'Informe o participante para a lista de espera.')
  }

  const cliente = await dbUsuario(event)
  const { data: participante } = await cliente
    .from('participantes')
    .select('id, nome')
    .eq('id', corpo.participanteId)
    .maybeSingle()

  if (!participante) {
    throw falhaValidacao('participanteId', 'Participante não encontrado.')
  }

  const { data, error } = await cliente
    .from('lista_espera')
    .insert({ turma_id: turmaId, participante_id: participante.id, registrado_por: sessao.id })
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoBanco(error)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível registrar na lista de espera.' })
  }

  const { count } = await cliente
    .from('lista_espera')
    .select('*', { count: 'exact', head: true })
    .eq('turma_id', turmaId)
    .eq('situacao', 'aguardando')
    .lte('ordem', data.ordem)

  return {
    id: data.id,
    turmaId: data.turma_id,
    participanteId: data.participante_id,
    posicao: count ?? 1,
    registradoEm: data.registrado_em,
    participante: { id: participante.id, nome: participante.nome },
  }
})
