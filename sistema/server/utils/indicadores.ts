import type { ParticipanteSinalizado } from '~/types/contratos'
import type { Atendimento } from '~/utils/indicadores'
import type { dbUsuario } from './db'
import { atingiuLimiteDeFaltas, faltasSeguidasSemJustificativa, totaisPorCategoria, type TotalPorCategoria } from '~/utils/relatorios'

type Cliente = Awaited<ReturnType<typeof dbUsuario>>

const falhaDosIndicadores = () => createError({ statusCode: 500, statusMessage: 'Não foi possível calcular os indicadores.' })

type LinhaDestinacao = { familia_id: string, data: string }
type LinhaPresenca = { participantes: { familia_id: string | null } | null, chamadas: { data_encontro: string } | null }

export async function carregarAtendimentos(cliente: Cliente, inicio: string, fim: string): Promise<Atendimento[]> {
  let destinacoes = cliente
    .from('movimentacoes_estoque')
    .select('familia_id, data')
    .eq('tipo', 'saida')
    .not('familia_id', 'is', null)
  if (inicio) destinacoes = destinacoes.gte('data', inicio)
  if (fim) destinacoes = destinacoes.lte('data', fim)

  let presencas = cliente
    .from('frequencias')
    .select('participantes!inner (familia_id), chamadas!inner (data_encontro)')
    .eq('presente', true)
    .not('participantes.familia_id', 'is', null)
  if (inicio) presencas = presencas.gte('chamadas.data_encontro', inicio)
  if (fim) presencas = presencas.lte('chamadas.data_encontro', fim)

  const [doacoes, frequencias] = await Promise.all([destinacoes, presencas])
  if (doacoes.error || frequencias.error) throw falhaDosIndicadores()

  return [
    ...((doacoes.data ?? []) as unknown as LinhaDestinacao[]).map(d => ({ familiaId: d.familia_id, data: d.data, origem: 'doacao' as const })),
    ...((frequencias.data ?? []) as unknown as LinhaPresenca[])
      .filter(f => f.participantes?.familia_id && f.chamadas)
      .map(f => ({ familiaId: f.participantes!.familia_id!, data: f.chamadas!.data_encontro, origem: 'frequencia' as const })),
  ]
}

type LinhaMovimentacao = { categoria_id: string, quantidade: number | string, categorias_item: { nome: string, unidade: string } | null }

export async function totaisDeMovimentacao(cliente: Cliente, tipo: 'entrada' | 'saida', inicio: string, fim: string): Promise<TotalPorCategoria[]> {
  let consulta = cliente
    .from('movimentacoes_estoque')
    .select('categoria_id, quantidade, categorias_item (nome, unidade)')
    .eq('tipo', tipo)
  if (tipo === 'saida') consulta = consulta.is('destino_sintetico', null)
  if (inicio) consulta = consulta.gte('data', inicio)
  if (fim) consulta = consulta.lte('data', fim)

  const { data, error } = await consulta
  if (error) throw falhaDosIndicadores()

  return totaisPorCategoria(((data ?? []) as unknown as LinhaMovimentacao[]).map(l => ({
    categoriaId: l.categoria_id,
    categoria: l.categorias_item?.nome ?? 'Categoria removida',
    unidade: l.categorias_item?.unidade ?? 'unidade',
    quantidade: Number(l.quantidade),
  })))
}

type LinhaInscricao = {
  turma_id: string
  participante_id: string
  turmas: { atividade: string, encerrada_em: string | null } | null
  participantes: { nome: string, telefone: string | null, situacao: string, familias: { telefone: string } | null } | null
}

type LinhaFrequencia = {
  participante_id: string
  presente: boolean
  justificada: boolean
  chamadas: { turma_id: string, data_encontro: string } | null
}

export async function calcularSinalizados(cliente: Cliente): Promise<ParticipanteSinalizado[]> {
  const falha = () => createError({ statusCode: 500, statusMessage: 'Não foi possível consultar os participantes sinalizados.' })

  const { data: inscricoes, error: erroInscricoes } = await cliente
    .from('inscricoes')
    .select('turma_id, participante_id, turmas (atividade, encerrada_em), participantes (nome, telefone, situacao, familias (telefone))')
    .eq('situacao', 'ativa')
  if (erroInscricoes) throw falha()

  const vigentes = ((inscricoes ?? []) as unknown as LinhaInscricao[])
    .filter(i => i.turmas && !i.turmas.encerrada_em && i.participantes?.situacao === 'ativo')
  if (!vigentes.length) return []

  const { data: frequencias, error } = await cliente
    .from('frequencias')
    .select('participante_id, presente, justificada, chamadas (turma_id, data_encontro)')
    .in('participante_id', [...new Set(vigentes.map(i => i.participante_id))])
  if (error) throw falha()

  const registros = new Map<string, Array<{ data: string, presente: boolean, justificada: boolean }>>()
  for (const f of (frequencias ?? []) as unknown as LinhaFrequencia[]) {
    if (!f.chamadas) continue
    const chave = `${f.participante_id}:${f.chamadas.turma_id}`
    const lista = registros.get(chave) ?? []
    lista.push({ data: f.chamadas.data_encontro, presente: f.presente, justificada: f.justificada })
    registros.set(chave, lista)
  }

  return vigentes
    .flatMap((i) => {
      const lista = registros.get(`${i.participante_id}:${i.turma_id}`) ?? []
      if (!atingiuLimiteDeFaltas(lista)) return []
      return [{
        participanteId: i.participante_id,
        nome: i.participantes!.nome,
        turmaId: i.turma_id,
        atividade: i.turmas!.atividade,
        telefone: i.participantes!.familias?.telefone ?? i.participantes!.telefone,
        faltasSeguidas: faltasSeguidasSemJustificativa(lista),
        ultimaFalta: lista.map(r => r.data).sort().at(-1)!,
      }]
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
}
