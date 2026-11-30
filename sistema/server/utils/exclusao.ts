import type { SolicitacaoExclusaoResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'
import { prazoDeResposta, type EtapaExclusao } from '~/utils/exclusao'

type SolicitacaoLinha = Database['public']['Tables']['solicitacoes_exclusao']['Row']
type EtapaLinha = Pick<Database['public']['Tables']['solicitacoes_exclusao_etapas']['Row'], 'etapa' | 'data' | 'justificativa' | 'registrada_em'>

export const SELECAO_SOLICITACAO = '*, solicitacoes_exclusao_etapas (etapa, data, justificativa, registrada_em)'

export type SolicitacaoComEtapas = SolicitacaoLinha & { solicitacoes_exclusao_etapas: EtapaLinha[] | null }

export function solicitacaoParaResposta(linha: SolicitacaoComEtapas): SolicitacaoExclusaoResposta {
  return {
    id: linha.id,
    tipoTitular: linha.familia_id ? 'familia' : linha.participante_id ? 'participante' : null,
    cadastroId: linha.familia_id ?? linha.participante_id,
    titularNome: linha.titular_nome,
    motivo: linha.motivo,
    recebidaEm: linha.recebida_em,
    prazoResposta: prazoDeResposta(linha.recebida_em),
    etapa: linha.etapa as EtapaExclusao,
    etapaEm: linha.etapa_em,
    justificativaNegativa: linha.justificativa_negativa,
    titularAvisadoEm: linha.titular_avisado_em,
    etapas: [...(linha.solicitacoes_exclusao_etapas ?? [])]
      .sort((a, b) => a.registrada_em.localeCompare(b.registrada_em) || a.data.localeCompare(b.data))
      .map(e => ({ etapa: e.etapa as EtapaExclusao, data: e.data, justificativa: e.justificativa })),
  }
}
