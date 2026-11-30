export default defineEventHandler(async (event) => {
  const cliente = await dbUsuario(event)

  const { data, error } = await cliente
    .from('conteudo_institucional')
    .select('historico, missao, endereco, contatos, atualizado_em')
    .maybeSingle()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível consultar o conteúdo institucional.',
    })
  }

  return data
})
