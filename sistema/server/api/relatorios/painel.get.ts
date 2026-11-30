import type { PainelIndicadores } from '~/types/contratos'
import { agruparFamiliasAtendidas, CRITERIO_ATENDIMENTO, DESCRICAO_CRITERIO, totalDeAtendimentos } from '~/utils/indicadores'
import { validarPeriodo } from '~/utils/relatorios'

function texto(valor: unknown): string {
  return typeof valor === 'string' ? valor.trim() : ''
}

export default defineEventHandler(async (event): Promise<PainelIndicadores> => {
  const t0 = performance.now()
  await exigirOperacao(event, 'consultar_painel')
  const query = getQuery(event)
  const inicio = texto(query.inicio)
  const fim = texto(query.fim)

  if (!inicio) throw falhaValidacao('inicio', 'Informe o início do período.')
  if (!fim) throw falhaValidacao('fim', 'Informe o fim do período.')
  const falha = validarPeriodo(inicio, fim)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const [atendimentos, ativos, itensRecebidos, itensDistribuidos, sinalizados] = await Promise.all([
    carregarAtendimentos(cliente, inicio, fim),
    cliente.from('participantes').select('id', { count: 'exact', head: true }).eq('situacao', 'ativo'),
    totaisDeMovimentacao(cliente, 'entrada', inicio, fim),
    totaisDeMovimentacao(cliente, 'saida', inicio, fim),
    calcularSinalizados(cliente),
  ])

  if (ativos.error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível calcular os indicadores.' })
  }

  const familias = agruparFamiliasAtendidas(atendimentos)

  setHeader(event, 'Server-Timing', `painel;dur=${Math.round(performance.now() - t0)}`)
  return {
    inicio,
    fim,
    criterio: DESCRICAO_CRITERIO[CRITERIO_ATENDIMENTO],
    familiasAtendidas: familias.length,
    atendimentos: totalDeAtendimentos(familias),
    participantesAtivos: ativos.count ?? 0,
    itensRecebidos,
    itensDistribuidos,
    sinalizados,
  }
})
