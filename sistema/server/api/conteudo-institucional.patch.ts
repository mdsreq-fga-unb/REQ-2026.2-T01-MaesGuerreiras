import type { Json } from '~/types/database.types'
import { prepararConteudoInstitucional } from '~/utils/conteudo-institucional'

const ID_CONTEUDO_INSTITUCIONAL = '00000000-0000-4000-8000-000000000001'

export default defineEventHandler(async (event) => {
  const sessao = await exigirOperacao(event, 'publicar_conteudo_institucional')
  const corpo: unknown = await readBody(event)

  const cliente = await dbUsuario(event)

  const { data: existente, error: erroBusca } = await cliente
    .from('conteudo_institucional')
    .select('id')
    .maybeSingle()

  if (erroBusca) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível consultar o conteúdo institucional.',
    })
  }

  const validacao = prepararConteudoInstitucional(corpo, !!existente)

  if (validacao.erro) {
    throw falhaValidacao(
      validacao.erro.campo,
      validacao.erro.mensagem,
    )
  }

  const contatosJson: Json | undefined = validacao.dados?.contatos?.map(contato => ({
    tipo: contato.tipo,
    informacao: contato.informacao,
  }))

  const dadosAtualizacao = {
    ...(validacao.dados?.historico !== undefined
      ? { historico: validacao.dados.historico }
      : {}),
    ...(validacao.dados?.missao !== undefined
      ? { missao: validacao.dados.missao }
      : {}),
    ...(validacao.dados?.endereco !== undefined
      ? { endereco: validacao.dados.endereco }
      : {}),
    ...(contatosJson !== undefined ? { contatos: contatosJson } : {}),
    atualizado_em: new Date().toISOString(),
    atualizado_por: sessao.id,
  }

  const consulta = existente
    ? await cliente
        .from('conteudo_institucional')
        .update(dadosAtualizacao)
        .eq('id', existente.id)
        .select('historico, missao, endereco, contatos, atualizado_em')
        .single()
    : await cliente
        .from('conteudo_institucional')
        .insert({
          id: ID_CONTEUDO_INSTITUCIONAL,
          historico: validacao.dados!.historico!,
          missao: validacao.dados!.missao!,
          endereco: validacao.dados!.endereco!,
          contatos: contatosJson!,
          atualizado_em: dadosAtualizacao.atualizado_em,
          atualizado_por: sessao.id,
        })
        .select('historico, missao, endereco, contatos, atualizado_em')
        .single()

  if (consulta.error || !consulta.data) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Não foi possível publicar o conteúdo institucional.',
    })
  }

  return consulta.data
})
