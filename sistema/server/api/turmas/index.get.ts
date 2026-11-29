import type { TurmaResposta } from '~/types/contratos'

type TurmaConsulta = {
  id: string
  atividade: string
  data_inicio: string
  data_termino: string
  dias_semana: string[]
  horario: string
  vagas: number
  encerrada_em: string | null
  motivo_encerramento: string | null
  inscricoes: Array<{
    id: string
    situacao: string
  }>
  lista_espera: Array<{
    situacao: string
  }>
}

export default defineEventHandler(async (event): Promise<TurmaResposta[]> => {
  await exigirOperacao(event, 'consultar_participante')
  const cliente = await dbUsuario(event)

  const { data: turmas, error } = await cliente
    .from('turmas')
    .select(`
      id,
      atividade,
      data_inicio,
      data_termino,
      dias_semana,
      horario,
      vagas,
      encerrada_em,
      motivo_encerramento,
      inscricoes (
        id,
        situacao
      ),
      lista_espera (
        situacao
      )
    `)
    .order('data_inicio', { ascending: false })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar as turmas.' })
  }

  const linhas = (turmas || []) as unknown as TurmaConsulta[]

  return linhas.map(t => turmaParaResposta(
    t,
    (t.inscricoes || []).filter(i => i.situacao === 'ativa').length,
    (t.lista_espera || []).filter(e => e.situacao === 'aguardando').length,
  ))
})
