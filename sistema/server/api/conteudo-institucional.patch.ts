import type { Json } from '~/types/database.types'

interface ContatoInstitucional {
  tipo: string
  informacao: string
}

interface ConteudoInstitucionalCorpo {
  historico: string
  missao: string
  endereco: string
  contatos: ContatoInstitucional[]
}

const ID_CONTEUDO_INSTITUCIONAL = '00000000-0000-4000-8000-000000000001'

export default defineEventHandler(async (event) => {
  const sessao = await exigirOperacao(event, 'publicar_conteudo_institucional')
  const corpo = await readBody<ConteudoInstitucionalCorpo>(event)

  if (
    typeof corpo?.historico !== 'string'
    || !corpo.historico.trim()
  ) {
    throw falhaValidacao('historico', 'Informe o histórico da associação.')
  }

  if (
    typeof corpo?.missao !== 'string'
    || !corpo.missao.trim()
  ) {
    throw falhaValidacao('missao', 'Informe a missão da associação.')
  }

  if (
    typeof corpo?.endereco !== 'string'
    || !corpo.endereco.trim()
  ) {
    throw falhaValidacao('endereco', 'Informe o endereço da associação.')
  }

  if (!Array.isArray(corpo?.contatos) || corpo.contatos.length === 0) {
    throw falhaValidacao('contatos', 'Informe pelo menos um contato.')
  }

  for (const contato of corpo.contatos) {
    if (
      typeof contato?.tipo !== 'string'
      || !contato.tipo.trim()
      || typeof contato?.informacao !== 'string'
      || !contato.informacao.trim()
    ) {
      throw falhaValidacao('contatos', 'Preencha o tipo e a informação de todos os contatos.')
    }
  }

  const cliente = await dbUsuario(event)

  const dados = {
    historico: corpo.historico.trim(),
    missao: corpo.missao.trim(),
    endereco: corpo.endereco.trim(),
    contatos: corpo.contatos.map(contato => ({
      tipo: contato.tipo.trim(),
      informacao: contato.informacao.trim(),
    })) as NonNullable<Json>,
    atualizado_em: new Date().toISOString(),
    atualizado_por: sessao.id,
  }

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

  const consulta = existente
    ? await cliente
        .from('conteudo_institucional')
        .update(dados)
        .eq('id', existente.id)
        .select('historico, missao, endereco, contatos, atualizado_em')
        .single()
    : await cliente
        .from('conteudo_institucional')
        .insert({
          id: ID_CONTEUDO_INSTITUCIONAL,
          ...dados,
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
