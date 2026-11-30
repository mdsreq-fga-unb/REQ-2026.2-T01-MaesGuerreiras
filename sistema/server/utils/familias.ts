import type { FamiliaResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'

type FamiliaLinha = Database['public']['Tables']['familias']['Row']

export function familiaParaResposta(data: FamiliaLinha): FamiliaResposta {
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
