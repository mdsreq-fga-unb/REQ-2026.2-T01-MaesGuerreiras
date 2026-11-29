import type { RelatorioDoacoesRecebidas } from '~/types/contratos'
import { totaisPorCategoria, validarPeriodo } from '~/utils/relatorios'

type LinhaRecebimento = {
  id: string
  data: string
  quantidade: number | string
  categoria_id: string
  doador_id: string
  categorias_item: { nome: string, unidade: string } | null
  doadores: { nome: string } | null
}

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

export default defineEventHandler(async (event): Promise<RelatorioDoacoesRecebidas> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'gerar_relatorio')
  const query = getQuery(event)
  const inicio = texto(query.inicio)
  const fim = texto(query.fim)
  const categoriaId = texto(query.categoriaId)
  const doadorId = texto(query.doadorId)

  const falha = validarPeriodo(inicio, fim)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  let consulta = cliente
    .from('movimentacoes_estoque')
    .select('id, data, quantidade, categoria_id, doador_id, categorias_item (nome, unidade), doadores (nome)')
    .eq('tipo', 'entrada')
    .order('data', { ascending: true })
    .order('criado_em', { ascending: true })

  if (inicio) consulta = consulta.gte('data', inicio)
  if (fim) consulta = consulta.lte('data', fim)
  if (categoriaId) consulta = consulta.eq('categoria_id', categoriaId)
  if (doadorId) consulta = consulta.eq('doador_id', doadorId)

  const { data, error } = await consulta
  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível gerar o relatório de doações recebidas.' })
  }

  const itens = ((data ?? []) as unknown as LinhaRecebimento[]).map(linha => ({
    id: linha.id,
    data: linha.data,
    categoriaId: linha.categoria_id,
    categoria: linha.categorias_item?.nome ?? 'Categoria removida',
    unidade: linha.categorias_item?.unidade ?? 'unidade',
    doadorId: linha.doador_id,
    doador: linha.doadores?.nome ?? 'Doador não encontrado',
    quantidade: Number(linha.quantidade),
  }))

  setHeader(event, 'Server-Timing', `relatorio;dur=${Math.round(performance.now() - t0)}`)
  return { itens, totais: totaisPorCategoria(itens) }
})
