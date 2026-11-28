import type { FamiliaCorpo, FamiliaResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'
import { chaveDeEnvioValida, ehChaveRepetida } from '~/utils/envio'
import { titularConsentimentoInformado, validarFamilia } from '~/utils/familias'

type FamiliaLinha = Database['public']['Tables']['familias']['Row']

function paraResposta(data: FamiliaLinha): FamiliaResposta {
  return {
    id: data.id,
    nomeResponsavel: data.nome_responsavel,
    telefone: data.telefone,
    logradouro: data.logradouro,
    complemento: data.complemento,
    cidade: data.cidade,
    numeroMoradores: data.numero_moradores,
    observacoes: data.observacoes,
    situacao: data.situacao,
    dataCadastro: data.data_cadastro,
    titularConsentimentoId: data.titular_consentimento_id,
  }
}

export default defineEventHandler(async (event): Promise<FamiliaResposta> => {
  const sessao = await exigirOperacao(event, 'cadastrar_familia')
  const corpo = await readBody<FamiliaCorpo>(event)
  const chaveEnvio = chaveDeEnvioValida(corpo?.chaveEnvio)
  const cliente = await dbUsuario(event)

  async function jaGravada() {
    if (!chaveEnvio) return null
    const { data } = await cliente.from('familias').select('*').eq('chave_envio', chaveEnvio).maybeSingle()
    return data
  }

  const existente = await jaGravada()
  if (existente) return paraResposta(existente)

  const falha = validarFamilia(corpo)
  if (falha) {
    throw falhaValidacao(falha.campo, falha.mensagem)
  }
  if (!titularConsentimentoInformado(corpo.titularConsentimentoId)) {
    throw falhaValidacao('titularConsentimentoId', 'Selecione um titular com consentimento vigente para cadastro e atendimento (RN19).')
  }
  const titularConsentimentoId = corpo.titularConsentimentoId.trim()

  const { data: consentimentoValido, error: erroConsentimento } = await cliente
    .rpc('consentimento_vigente', {
      p_titular_id: titularConsentimentoId,
      p_finalidade: 'cadastro_atendimento',
    })

  if (erroConsentimento) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível verificar o consentimento para cadastro.' })
  }
  if (!consentimentoValido) {
    throw falhaValidacao('titularConsentimentoId', 'O cadastro exige consentimento prévio vigente para cadastro e atendimento (RN19).')
  }

  const { data, error } = await cliente
    .from('familias')
    .insert({
      nome_responsavel: corpo.nomeResponsavel.trim(),
      telefone: corpo.telefone.trim(),
      logradouro: corpo.logradouro.trim(),
      complemento: corpo.complemento?.trim() || null,
      cidade: corpo.cidade.trim(),
      numero_moradores: corpo.numeroMoradores ?? null,
      observacoes: corpo.observacoes?.trim() || null,
      situacao: 'ativa',
      titular_consentimento_id: titularConsentimentoId,
      criado_por: sessao.id,
      chave_envio: chaveEnvio,
    })
    .select()
    .single()

  if (ehChaveRepetida(error)) {
    const gravada = await jaGravada()
    if (gravada) return paraResposta(gravada)
  }
  if (error || !data) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível cadastrar a família.' })
  }

  return paraResposta(data)
})
