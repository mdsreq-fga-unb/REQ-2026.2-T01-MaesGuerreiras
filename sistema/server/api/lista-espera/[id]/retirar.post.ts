import { falhaDoBanco } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<{ id: string }> => {
  const sessao = await exigirOperacao(event, 'registrar_lista_espera')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID do registro obrigatório.' })
  }

  const cliente = await dbUsuario(event)
  const { data, error } = await cliente
    .from('lista_espera')
    .update({ situacao: 'retirado', encerrado_por: sessao.id, encerrado_em: new Date().toISOString() })
    .eq('id', id)
    .select('id')
    .maybeSingle()

  if (error) {
    const doBanco = falhaDoBanco(error)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível retirar da lista de espera.' })
  }
  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'Registro da lista de espera não encontrado.' })
  }

  return { id: data.id }
})
