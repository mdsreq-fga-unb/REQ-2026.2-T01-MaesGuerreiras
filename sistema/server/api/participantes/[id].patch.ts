import type { ParticipanteAtualizacaoCorpo, ParticipanteResposta } from '~/types/contratos'
import { falhaDoParticipante, validarParticipante } from '~/utils/familias'

export default defineEventHandler(async (event): Promise<ParticipanteResposta> => {
  await exigirOperacao(event, 'atualizar_participante')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID do participante obrigatório.' })
  }

  const corpo = await readBody<ParticipanteAtualizacaoCorpo>(event)
  const falha = validarParticipante(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('participantes')
    .select('id, situacao')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Participante não encontrado.' })
  }
  if (atual.situacao !== 'ativo') {
    throw falhaValidacao('situacao', 'O participante está inativo e o cadastro não pode mais ser alterado.')
  }

  const { data, error } = await cliente
    .from('participantes')
    .update({
      nome: corpo.nome.trim(),
      data_nascimento: corpo.dataNascimento,
      telefone: corpo.telefone?.trim() || null,
      observacoes: corpo.observacoes?.trim() || null,
    })
    .eq('id', id)
    .select('*, familias (id, nome_responsavel)')
    .single()

  if (error || !data) {
    const doBanco = falhaDoParticipante(error)
    if (doBanco) throw createError({ statusCode: doBanco.status, statusMessage: doBanco.mensagem, data: { campo: doBanco.campo } })
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível atualizar o participante.' })
  }

  const familia = (data as unknown as { familias: { id: string, nome_responsavel: string } | null }).familias

  return {
    id: data.id,
    nome: data.nome,
    dataNascimento: data.data_nascimento,
    telefone: data.telefone,
    observacoes: data.observacoes,
    situacao: data.situacao,
    dataCadastro: data.data_cadastro,
    familiaId: data.familia_id,
    familia: familia ? { id: familia.id, nomeResponsavel: familia.nome_responsavel } : null,
    responsavelLegal: data.responsavel_legal,
    motivoAusenciaResponsavel: data.motivo_ausencia_responsavel,
    titularConsentimentoId: data.titular_consentimento_id,
  }
})
