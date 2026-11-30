import type { FamiliaResposta } from '~/types/contratos'
import { filtroDeSituacaoFamilia } from '~/utils/familias'

export default defineEventHandler(async (event): Promise<FamiliaResposta[]> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'consultar_participante')
  const query = getQuery(event)
  const busca = typeof query.busca === 'string' ? query.busca.trim().toLowerCase() : ''
  const situacao = filtroDeSituacaoFamilia(typeof query.situacao === 'string' ? query.situacao.trim() : query.situacao)
  if (!situacao) {
    throw falhaValidacao('situacao', 'A situação deve ser ativa, inativa ou todas.')
  }

  const cliente = await dbUsuario(event)
  let consulta = cliente
    .from('familias')
    .select('*')
    .order('nome_responsavel', { ascending: true })

  if (situacao !== 'todas') {
    consulta = consulta.eq('situacao', situacao)
  }
  if (busca) {
    consulta = consulta.ilike('nome_responsavel', `%${busca}%`)
  }

  const { data, error } = await consulta
  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível listar as famílias.' })
  }

  const duracao = Math.round(performance.now() - t0)
  setHeader(event, 'Server-Timing', `busca;dur=${duracao}`)

  return (data ?? []).map(familiaParaResposta)
})
