import type { AtividadeResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'

type AtividadeLinha = Pick<
  Database['public']['Tables']['atividades']['Row'],
  | 'id'
  | 'titulo'
  | 'tipo'
  | 'data'
  | 'horario'
  | 'local'
  | 'publico'
  | 'criado_por'
  | 'criado_em'
  | 'cancelada_em'
  | 'cancelada_por'
>

export function atividadeParaResposta(a: AtividadeLinha): AtividadeResposta {
  return {
    id: a.id,
    titulo: a.titulo,
    tipo: a.tipo,
    data: a.data,
    horario: a.horario,
    local: a.local,
    publico: a.publico,
    criadoPor: a.criado_por,
    criadoEm: a.criado_em,
    canceladaEm: a.cancelada_em,
    canceladaPor: a.cancelada_por,
  }
}
