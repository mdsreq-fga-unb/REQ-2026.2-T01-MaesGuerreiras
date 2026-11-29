import type { ItemNecessarioCorpo, ItemNecessarioResposta } from '~/types/contratos'
import { validarItemNecessario } from '~/utils/doacoes'

export default defineEventHandler(async (event): Promise<ItemNecessarioResposta> => {
  const sessao = await exigirOperacao(event, 'publicar_itens_necessarios')
  const corpo = await readBody<ItemNecessarioCorpo>(event)
  const falha = validarItemNecessario(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const { data: categoria } = await cliente
    .from('categorias_item')
    .select('id, nome, unidade')
    .eq('id', corpo.categoriaId)
    .maybeSingle()

  if (!categoria) {
    throw falhaValidacao('categoriaId', 'Categoria não encontrada.')
  }

  const { data, error } = await cliente
    .from('itens_necessarios')
    .insert({
      categoria_id: categoria.id,
      quantidade: corpo.quantidade ?? null,
      publicado_por: sessao.id,
    })
    .select('id, categoria_id, quantidade, publicado_em')
    .single()

  if (error || !data) {
    if (error?.message?.includes('itens_necessarios_categoria_publicada')) {
      throw falhaValidacao('categoriaId', 'Esta categoria já está na lista de itens necessários.')
    }
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível publicar o item.' })
  }

  return {
    id: data.id,
    categoriaId: data.categoria_id,
    categoria: categoria.nome,
    unidade: categoria.unidade,
    quantidade: data.quantidade === null ? null : Number(data.quantidade),
    publicadoEm: data.publicado_em,
  }
})
