import type { ParticipanteCorpo, ParticipanteResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'
import { chaveDeEnvioValida, ehChaveRepetida } from '~/utils/envio'
import { titularConsentimentoInformado, validarParticipante } from '~/utils/familias'

type ParticipanteLinha = Database['public']['Tables']['participantes']['Row']

function paraResposta(data: ParticipanteLinha): ParticipanteResposta {
  return {
    id: data.id,
    nome: data.nome,
    dataNascimento: data.data_nascimento,
    telefone: data.telefone,
    observacoes: data.observacoes,
    situacao: data.situacao,
    dataCadastro: data.data_cadastro,
    familiaId: data.familia_id,
    familia: null,
    responsavelLegal: data.responsavel_legal,
    motivoAusenciaResponsavel: data.motivo_ausencia_responsavel,
    titularConsentimentoId: data.titular_consentimento_id,
    turmas: [],
  }
}

export default defineEventHandler(async (event): Promise<ParticipanteResposta> => {
  const sessao = await exigirOperacao(event, 'cadastrar_participante')
  const corpo = await readBody<ParticipanteCorpo>(event)
  const chaveEnvio = chaveDeEnvioValida(corpo?.chaveEnvio)
  const cliente = await dbUsuario(event)

  async function jaGravado() {
    if (!chaveEnvio) return null
    const { data } = await cliente.from('participantes').select('*').eq('chave_envio', chaveEnvio).maybeSingle()
    return data
  }

  const existente = await jaGravado()
  if (existente) return paraResposta(existente)

  const falha = validarParticipante(corpo)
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
    .from('participantes')
    .insert({
      nome: corpo.nome.trim(),
      data_nascimento: corpo.dataNascimento,
      telefone: corpo.telefone?.trim() || null,
      observacoes: corpo.observacoes?.trim() || null,
      situacao: 'ativo',
      titular_consentimento_id: titularConsentimentoId,
      criado_por: sessao.id,
      chave_envio: chaveEnvio,
    })
    .select()
    .single()

  if (ehChaveRepetida(error)) {
    const gravado = await jaGravado()
    if (gravado) return paraResposta(gravado)
  }
  if (error || !data) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível cadastrar o participante.' })
  }

  return paraResposta(data)
})
