import type { ParticipanteSinalizado } from '~/types/contratos'
import { atingiuLimiteDeFaltas, faltasSeguidasSemJustificativa } from '~/utils/relatorios'

type LinhaInscricao = {
  turma_id: string
  participante_id: string
  turmas: { atividade: string, encerrada_em: string | null } | null
  participantes: { nome: string, telefone: string | null, situacao: string, familias: { telefone: string } | null } | null
}

type LinhaFrequencia = {
  participante_id: string
  presente: boolean
  justificada: boolean
  chamadas: { turma_id: string, data_encontro: string } | null
}

export default defineEventHandler(async (event): Promise<ParticipanteSinalizado[]> => {
  await exigirOperacao(event, 'consultar_sinalizados')
  const cliente = await dbUsuario(event)

  const { data: inscricoes, error: erroInscricoes } = await cliente
    .from('inscricoes')
    .select('turma_id, participante_id, turmas (atividade, encerrada_em), participantes (nome, telefone, situacao, familias (telefone))')
    .eq('situacao', 'ativa')

  if (erroInscricoes) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar os participantes sinalizados.' })
  }

  const vigentes = ((inscricoes ?? []) as unknown as LinhaInscricao[])
    .filter(i => i.turmas && !i.turmas.encerrada_em && i.participantes?.situacao === 'ativo')
  if (!vigentes.length) return []

  const { data: frequencias, error } = await cliente
    .from('frequencias')
    .select('participante_id, presente, justificada, chamadas (turma_id, data_encontro)')
    .in('participante_id', [...new Set(vigentes.map(i => i.participante_id))])

  if (error) {
    throw createError({ statusCode: 500, statusMessage: 'Não foi possível consultar os participantes sinalizados.' })
  }

  const registros = new Map<string, Array<{ data: string, presente: boolean, justificada: boolean }>>()
  for (const f of (frequencias ?? []) as unknown as LinhaFrequencia[]) {
    if (!f.chamadas) continue
    const chave = `${f.participante_id}:${f.chamadas.turma_id}`
    const lista = registros.get(chave) ?? []
    lista.push({ data: f.chamadas.data_encontro, presente: f.presente, justificada: f.justificada })
    registros.set(chave, lista)
  }

  return vigentes
    .flatMap((i) => {
      const lista = registros.get(`${i.participante_id}:${i.turma_id}`) ?? []
      if (!atingiuLimiteDeFaltas(lista)) return []
      return [{
        participanteId: i.participante_id,
        nome: i.participantes!.nome,
        turmaId: i.turma_id,
        atividade: i.turmas!.atividade,
        telefone: i.participantes!.familias?.telefone ?? i.participantes!.telefone,
        faltasSeguidas: faltasSeguidasSemJustificativa(lista),
        ultimaFalta: lista.map(r => r.data).sort().at(-1)!,
      }]
    })
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
})
