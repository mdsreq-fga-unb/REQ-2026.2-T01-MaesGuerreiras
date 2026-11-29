import type { ItemNecessarioResposta } from '~/types/contratos'

type LinhaItem = {
  id: string
  categoria_id: string
  quantidade: number | string | null
  publicado_em: string
  categorias_item: { nome: string, unidade: string } | null
}

export default defineEventHandler(async (event): Promise<ItemNecessarioResposta[]> => {
  const t0 = performance.now()
  const cliente = await dbUsuario(event)
  const { data, error } = await cliente
    .from('itens_necessarios')
    .select('id, categoria_id, quantidade, publicado_em, categorias_item (nome, unidade)')
    .is('removido_em', null)

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar a lista de itens necessários.' })
  }

  setHeader(event, 'Server-Timing', `lista;dur=${Math.round(performance.now() - t0)}`)
  return ((data ?? []) as unknown as LinhaItem[])
    .map(linha => ({
      id: linha.id,
      categoriaId: linha.categoria_id,
      categoria: linha.categorias_item?.nome ?? 'Categoria',
      unidade: linha.categorias_item?.unidade ?? 'unidade',
      quantidade: linha.quantidade === null ? null : Number(linha.quantidade),
      publicadoEm: linha.publicado_em,
    }))
    .sort((a, b) => a.categoria.localeCompare(b.categoria, 'pt-BR'))
})
