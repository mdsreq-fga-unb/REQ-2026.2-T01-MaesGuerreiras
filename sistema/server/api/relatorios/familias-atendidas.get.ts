import type { RelatorioFamiliasAtendidas } from '~/types/contratos'
import { agruparFamiliasAtendidas, CRITERIO_ATENDIMENTO, DESCRICAO_CRITERIO } from '~/utils/indicadores'
import { validarPeriodo } from '~/utils/relatorios'

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

export default defineEventHandler(async (event): Promise<RelatorioFamiliasAtendidas> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'gerar_relatorio')
  const query = getQuery(event)
  const inicio = texto(query.inicio)
  const fim = texto(query.fim)

  const falha = validarPeriodo(inicio, fim)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const atendidas = agruparFamiliasAtendidas(await carregarAtendimentos(cliente, inicio, fim))

  const cadastros = new Map<string, { nome_responsavel: string, telefone: string, situacao: string }>()
  if (atendidas.length) {
    const { data, error } = await cliente
      .from('familias')
      .select('id, nome_responsavel, telefone, situacao')
      .in('id', atendidas.map(f => f.familiaId))
    if (error) {
      throw createError({ statusCode: 500, statusMessage: 'Não foi possível gerar o relatório de famílias atendidas.' })
    }
    for (const f of data ?? []) cadastros.set(f.id, f)
  }

  const familias = atendidas
    .map((f) => {
      const cadastro = cadastros.get(f.familiaId)
      return {
        ...f,
        nome: cadastro?.nome_responsavel ?? 'Família não encontrada',
        telefone: cadastro?.telefone ?? '',
        situacao: cadastro?.situacao ?? 'inativa',
      }
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))

  setHeader(event, 'Server-Timing', `relatorio;dur=${Math.round(performance.now() - t0)}`)
  return { criterio: DESCRICAO_CRITERIO[CRITERIO_ATENDIMENTO], familias }
})
