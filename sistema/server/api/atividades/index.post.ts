import type { AtividadeCorpo, AtividadeResposta } from '~/types/contratos'
import { validarAtividade } from '~/utils/atividades'

export default defineEventHandler(async (event): Promise<AtividadeResposta> => {
  // RF03: somente a Coordenação pode cadastrar atividades.
  const sessao = await exigirOperacao(event, 'cadastrar_atividade')
  const corpo = await readBody<AtividadeCorpo>(event)

  const falha = validarAtividade(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)

  const { data, error } = await cliente
    .from('atividades')
    .insert({
      titulo: corpo.titulo.trim(),
      tipo: corpo.tipo.trim(),
      data: corpo.data,
      horario: corpo.horario.trim(),
      local: corpo.local.trim(),
      publico: corpo.publico.trim(),
      // O responsável vem da sessão, nunca do corpo enviado pelo cliente.
      criado_por: sessao.id,
    })
    .select()
    .single()

  if (error || !data) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível cadastrar a atividade.',
    })
  }

  return atividadeParaResposta(data)
})
