import type { FamiliaResposta } from '~/types/contratos'
import { falhaDoCadastro } from '~/utils/familias'

export default defineEventHandler(async (event): Promise<FamiliaResposta> => {
  await exigirOperacao(event, 'inativar_familia')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID da família obrigatório.' })
  }

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('familias')
    .select('id, situacao')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Família não encontrada.' })
  }
  if (atual.situacao !== 'ativa') {
    throw falhaValidacao('situacao', 'A família já está inativa.')
  }

  const { data, error } = await cliente
    .from('familias')
    .update({ situacao: 'inativa' })
    .eq('id', id)
    .eq('situacao', 'ativa')
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoCadastro(error)
    if (doBanco) throw createError({ statusCode: doBanco.status, statusMessage: doBanco.mensagem, data: { campo: doBanco.campo } })
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível inativar a família.' })
  }

  return familiaParaResposta(data)
})
