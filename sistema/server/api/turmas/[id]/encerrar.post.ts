import type { EncerramentoTurmaCorpo, TurmaResposta } from '~/types/contratos'
import { dataHojeBrasilia } from '~/utils/frequencias'
import { falhaDoBanco, validarEncerramento } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<TurmaResposta> => {
  await exigirOperacao(event, 'encerrar_turma')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID da turma obrigatório.' })
  }

  const corpo = await readBody<EncerramentoTurmaCorpo>(event)
  const cliente = await dbUsuario(event)

  const { data: atual } = await cliente
    .from('turmas')
    .select('id, data_inicio, data_termino, encerrada_em')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Turma não encontrada.' })
  }
  if (atual.encerrada_em) {
    throw falhaValidacao('turmaId', 'A turma já está encerrada.')
  }

  const falha = validarEncerramento(corpo, { dataInicio: atual.data_inicio, dataTermino: atual.data_termino }, dataHojeBrasilia())
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const { data, error } = await cliente
    .from('turmas')
    .update({ encerrada_em: corpo.data, motivo_encerramento: corpo.motivo?.trim() || null })
    .eq('id', id)
    .is('encerrada_em', null)
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoBanco(error)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível encerrar a turma.' })
  }

  const { count } = await cliente
    .from('inscricoes')
    .select('*', { count: 'exact', head: true })
    .eq('turma_id', id)
    .eq('situacao', 'ativa')

  return turmaParaResposta(data, count ?? 0, 0)
})
