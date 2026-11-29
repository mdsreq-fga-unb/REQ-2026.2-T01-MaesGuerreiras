import type { TurmaResposta } from '~/types/contratos'
import type { Database } from '~/types/database.types'

type TurmaLinha = Pick<Database['public']['Tables']['turmas']['Row'],
  'id' | 'atividade' | 'data_inicio' | 'data_termino' | 'dias_semana' | 'horario' | 'vagas' | 'encerrada_em' | 'motivo_encerramento'>

export function turmaParaResposta(t: TurmaLinha, totalInscritos: number, aguardando: number): TurmaResposta {
  return {
    id: t.id,
    atividade: t.atividade,
    dataInicio: t.data_inicio,
    dataTermino: t.data_termino,
    diasSemana: t.dias_semana,
    horario: t.horario,
    vagas: t.vagas,
    totalInscritos,
    aguardando,
    encerradaEm: t.encerrada_em,
    motivoEncerramento: t.motivo_encerramento,
  }
}
