import type { ParticipanteSinalizado } from '~/types/contratos'

export default defineEventHandler(async (event): Promise<ParticipanteSinalizado[]> => {
  await exigirOperacao(event, 'consultar_sinalizados')
  return calcularSinalizados(await dbUsuario(event))
})
