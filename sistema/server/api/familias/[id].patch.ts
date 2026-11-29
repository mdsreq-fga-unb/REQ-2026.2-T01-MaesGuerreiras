import type { FamiliaAtualizacaoCorpo, FamiliaResposta } from '~/types/contratos'
import { falhaDoCadastro, validarFamilia } from '~/utils/familias'

export default defineEventHandler(async (event): Promise<FamiliaResposta> => {
  await exigirOperacao(event, 'atualizar_familia')
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID da família obrigatório.' })
  }

  const corpo = await readBody<FamiliaAtualizacaoCorpo>(event)
  const falha = validarFamilia(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }

  const cliente = await dbUsuario(event)
  const { data: atual } = await cliente
    .from('familias')
    .select('id, situacao')
    .eq('id', id)
    .maybeSingle()

  if (!atual) {
    throw createError({ statusCode: 404, statusMessage: 'Família não encontrada.' })
  }
  if (atual.situacao !== 'ativa') {
    throw falhaValidacao('situacao', 'A família está inativa e o cadastro não pode mais ser alterado.')
  }

  const { data, error } = await cliente
    .from('familias')
    .update({
      nome_responsavel: corpo.nomeResponsavel.trim(),
      telefone: corpo.telefone.trim(),
      logradouro: corpo.logradouro.trim(),
      complemento: corpo.complemento?.trim() || null,
      cidade: corpo.cidade.trim(),
      numero_moradores: corpo.numeroMoradores ?? null,
      observacoes: corpo.observacoes?.trim() || null,
    })
    .eq('id', id)
    .select()
    .single()

  if (error || !data) {
    const doBanco = falhaDoCadastro(error)
    if (doBanco) throw createError({ statusCode: doBanco.status, statusMessage: doBanco.mensagem, data: { campo: doBanco.campo } })
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível atualizar a família.' })
  }

  return familiaParaResposta(data)
})
