import type { AtividadePublicaResposta } from '~/types/contratos'
import { normalizarFiltrosAgenda } from '~/utils/agenda'

export default defineEventHandler(async (event): Promise<AtividadePublicaResposta[]> => {
  const { filtros, erro } = normalizarFiltrosAgenda(getQuery(event))

  if (erro) {
    throw createError({
      statusCode: 400,
      statusMessage: erro,
    })
  }

  const cliente = await dbUsuario(event)

  let consulta = cliente
    .from('atividades')
    .select('id, titulo, tipo, data, horario, local, publico')

  if (filtros.inicio) {
    consulta = consulta.gte('data', filtros.inicio)
  }

  if (filtros.fim) {
    consulta = consulta.lte('data', filtros.fim)
  }

  if (filtros.tipo) {
    consulta = consulta.eq('tipo', filtros.tipo)
  }

  const { data, error } = await consulta
    .order('data', { ascending: true })
    .order('horario', { ascending: true })

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível consultar a agenda de atividades.',
    })
  }

  return data ?? []
})
