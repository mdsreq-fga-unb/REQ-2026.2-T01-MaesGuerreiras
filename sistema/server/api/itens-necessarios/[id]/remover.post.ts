export default defineEventHandler(async (event) => {
  const sessao = await exigirOperacao(event, 'publicar_itens_necessarios')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID do item obrigatório.' })
  }

  const cliente = await dbUsuario(event)
  const { data, error } = await cliente
    .from('itens_necessarios')
    .update({ removido_por: sessao.id, removido_em: new Date().toISOString() })
    .eq('id', id)
    .is('removido_em', null)
    .select('id')
    .maybeSingle()

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível remover o item.' })
  }
  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'Item não encontrado na lista.' })
  }

  return { id: data.id }
})
