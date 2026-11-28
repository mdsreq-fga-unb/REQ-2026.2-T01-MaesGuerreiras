import type { InscricaoCorpo, InscricaoResposta } from '~/types/contratos'
import { ehCoordenacao } from '~/utils/perfis'
import { falhaDoBanco, validarInscricao } from '~/utils/turmas'

export default defineEventHandler(async (event): Promise<InscricaoResposta> => {
  const sessao = await exigirOperacao(event, 'inscrever_participante')
  const turmaId = getRouterParam(event, 'id')
  if (!turmaId) {
    throw createError({ statusCode: 400, statusMessage: 'ID da turma obrigatório.' })
  }

  const corpo = await readBody<InscricaoCorpo>(event)
  if (!corpo?.participanteId?.trim()) {
    throw falhaValidacao('participanteId', 'Informe o participante para inscrição.')
  }

  const cliente = await dbUsuario(event)

  const { data: participante, error: erroPart } = await cliente
    .from('participantes')
    .select('id, nome, situacao')
    .eq('id', corpo.participanteId)
    .single()

  if (erroPart || !participante) {
    throw falhaValidacao('participanteId', 'Participante não encontrado.')
  }

  const { data: turma, error: erroTurma } = await cliente
    .from('turmas')
    .select('id, vagas')
    .eq('id', turmaId)
    .single()

  if (erroTurma || !turma) {
    throw falhaValidacao('turmaId', 'Turma não encontrada.')
  }

  const { data: jaInscrito } = await cliente
    .from('inscricoes')
    .select('id')
    .eq('turma_id', turmaId)
    .eq('participante_id', corpo.participanteId)
    .eq('situacao', 'ativa')
    .maybeSingle()

  if (jaInscrito) {
    throw falhaValidacao('participanteId', 'O participante já está inscrito nesta turma.')
  }

  const { count: totalInscritos, error: erroCount } = await cliente
    .from('inscricoes')
    .select('*', { count: 'exact', head: true })
    .eq('turma_id', turmaId)
    .eq('situacao', 'ativa')

  if (erroCount) {
    throw createError({ statusCode: 500, statusMessage: 'Erro ao verificar ocupação de vagas.' })
  }

  const { data: fila, error: erroFila } = await cliente
    .from('lista_espera')
    .select('participante_id')
    .eq('turma_id', turmaId)
    .eq('situacao', 'aguardando')
    .order('ordem', { ascending: true })
    .limit(1)

  if (erroFila) {
    throw createError({ statusCode: 500, statusMessage: 'Erro ao verificar a lista de espera.' })
  }

  const falha = validarInscricao(
    { turmaId, participanteId: corpo.participanteId },
    participante,
    turma,
    totalInscritos ?? 0,
    { primeiro: fila?.[0]?.participante_id ?? null, podeConfirmar: ehCoordenacao(sessao.perfil) },
  )
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const { data: nova, error: erroNova } = await cliente
    .from('inscricoes')
    .insert({
      turma_id: turmaId,
      participante_id: corpo.participanteId,
      situacao: 'ativa',
      criado_por: sessao.id,
    })
    .select()
    .single()

  if (erroNova || !nova) {
    const doBanco = falhaDoBanco(erroNova)
    if (doBanco) throw falhaValidacao(doBanco.campo, doBanco.mensagem)
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível realizar a inscrição.' })
  }

  return {
    id: nova.id,
    turmaId: nova.turma_id,
    participanteId: nova.participante_id,
    dataInscricao: nova.data_inscricao,
    situacao: nova.situacao,
    participante: { id: participante.id, nome: participante.nome },
  }
})
