import type { TurmaAtualizacaoCorpo, TurmaResposta } from '~/types/contratos'
import { falhaDoBanco, validarReducaoDeVagas, validarTurma } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<TurmaResposta> => {
  await exigirOperacao(event, 'atualizar_turma')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID da turma obrigatório.' })
  }

  const corpo = await readBody<TurmaAtualizacaoCorpo>(event)
  const cliente = await dbUsuario(event)

  const { data: atual } = await cliente
    .from('turmas')
    .select('id, atividade')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Turma não encontrada.' })
  }

  const falha = validarTurma({ ...corpo, atividade: atual.atividade })
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const [inscritos, fila] = await Promise.all([
    cliente.from('inscricoes').select('*', { count: 'exact', head: true }).eq('turma_id', id).eq('situacao', 'ativa'),
    cliente.from('lista_espera').select('*', { count: 'exact', head: true }).eq('turma_id', id).eq('situacao', 'aguardando'),
  ])
  if (inscritos.error || fila.error) {
    throw createError({ statusCode: 500, statusMessage: 'Erro ao verificar a ocupação da turma.' })
  }

  const totalInscritos = inscritos.count ?? 0
  const reducao = validarReducaoDeVagas(corpo.vagas, totalInscritos)
  if (reducao) {
    throw falhaValidacao(reducao.campo, reducao.mensagem)
  }

  const { data, error } = await cliente
    .from('turmas')
    .update({
      data_inicio: corpo.dataInicio,
      data_termino: corpo.dataTermino,
      dias_semana: corpo.diasSemana,
      horario: corpo.horario.trim(),
      vagas: corpo.vagas,
    })
    .eq('id', id)
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoBanco(error)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível atualizar a turma.' })
  }

  return {
    id: data.id,
    atividade: data.atividade,
    dataInicio: data.data_inicio,
    dataTermino: data.data_termino,
    diasSemana: data.dias_semana,
    horario: data.horario,
    vagas: data.vagas,
    totalInscritos,
    aguardando: fila.count ?? 0,
  }
})
