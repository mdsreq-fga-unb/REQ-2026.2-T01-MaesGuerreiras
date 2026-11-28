import type { ListaEsperaResposta } from '~/types/contratos'

type ListaEsperaConsulta = {
  id: string
  turma_id: string
  participante_id: string
  registrado_em: string
  participantes: { id: string, nome: string } | null
}

export default defineEventHandler(async (event): Promise<ListaEsperaResposta[]> => {
  await exigirOperacao(event, 'consultar_inscritos')
  const turmaId = getRouterParam(event, 'id')
  if (!turmaId) {
    throw createError({ statusCode: 400, statusMessage: 'ID da turma obrigatório.' })
  }

  const cliente = await dbUsuario(event)
  const { data, error } = await cliente
    .from('lista_espera')
    .select('id, turma_id, participante_id, registrado_em, participantes (id, nome)')
    .eq('turma_id', turmaId)
    .eq('situacao', 'aguardando')
    .order('ordem', { ascending: true })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar a lista de espera.' })
  }

  return ((data || []) as unknown as ListaEsperaConsulta[]).map((linha, indice) => ({
    id: linha.id,
    turmaId: linha.turma_id,
    participanteId: linha.participante_id,
    posicao: indice + 1,
    registradoEm: linha.registrado_em,
    participante: linha.participantes ?? undefined,
  }))
})
