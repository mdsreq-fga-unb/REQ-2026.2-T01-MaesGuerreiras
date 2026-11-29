import type { FamiliaCorpo, FamiliaResposta } from '~/types/contratos'
import { chaveDeEnvioValida, ehChaveRepetida } from '~/utils/envio'
import { titularConsentimentoInformado, validarFamilia } from '~/utils/familias'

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
  if (existente) return familiaParaResposta(existente)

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
    if (gravada) return familiaParaResposta(gravada)
  }
  if (error || !data) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível cadastrar a família.' })
  }

  return familiaParaResposta(data)
})
