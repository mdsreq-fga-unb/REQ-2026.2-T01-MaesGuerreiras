import type { AtividadeResposta } from '~/types/contratos'
import { atividadeParaResposta } from '~~/server/utils/atividades'

export default defineEventHandler(async (event): Promise<AtividadeResposta[]> => {
  // RF04: somente a Coordenação pode consultar as atividades para gerenciamento.
  await exigirOperacao(event, 'consultar_atividades')

  const cliente = await dbUsuario(event)

  const { data, error } = await cliente
    .from('atividades')
    .select('*')
    .order('data', { ascending: true })
    .order('horario', { ascending: true })

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível consultar as atividades.',
    })
  }

  return (data ?? []).map(atividadeParaResposta)
})
