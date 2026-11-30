import type { RelatorioDoacoesDistribuidas } from '~/types/contratos'
import { totaisPorCategoria, validarPeriodo } from '~/utils/relatorios'

type LinhaDestinacao = {
  id: string
  data: string
  quantidade: number | string
  categoria_id: string
  familia_id: string | null
  turma_id: string | null
  categorias_item: { nome: string, unidade: string } | null
  familias: { nome_responsavel: string } | null
  turmas: { atividade: string } | null
}

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

export default defineEventHandler(async (event): Promise<RelatorioDoacoesDistribuidas> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'gerar_relatorio')
  const query = getQuery(event)
  const inicio = texto(query.inicio)
  const fim = texto(query.fim)
  const categoriaId = texto(query.categoriaId)
  const familiaId = texto(query.familiaId)

  const falha = validarPeriodo(inicio, fim)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  let consulta = cliente
    .from('movimentacoes_estoque')
    .select('id, data, quantidade, categoria_id, familia_id, turma_id, categorias_item (nome, unidade), familias (nome_responsavel), turmas (atividade)')
    .eq('tipo', 'saida')
    .is('destino_sintetico', null)
    .order('data', { ascending: true })
    .order('criado_em', { ascending: true })

  if (inicio) consulta = consulta.gte('data', inicio)
  if (fim) consulta = consulta.lte('data', fim)
  if (categoriaId) consulta = consulta.eq('categoria_id', categoriaId)
  if (familiaId) consulta = consulta.eq('familia_id', familiaId)

  const { data, error } = await consulta
  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível gerar o relatório de doações distribuídas.' })
  }

  const itens = ((data ?? []) as unknown as LinhaDestinacao[]).map(linha => ({
    id: linha.id,
    data: linha.data,
    categoriaId: linha.categoria_id,
    categoria: linha.categorias_item?.nome ?? 'Categoria removida',
    unidade: linha.categorias_item?.unidade ?? 'unidade',
    destinoTipo: linha.familia_id ? 'familia' as const : 'turma' as const,
    destinoId: (linha.familia_id ?? linha.turma_id)!,
    destino: linha.familia_id
      ? (linha.familias?.nome_responsavel ?? 'Família não encontrada')
      : (linha.turmas?.atividade ?? 'Turma não encontrada'),
    quantidade: Number(linha.quantidade),
  }))

  setHeader(event, 'Server-Timing', `relatorio;dur=${Math.round(performance.now() - t0)}`)
  return { itens, totais: totaisPorCategoria(itens) }
})
