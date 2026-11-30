import type { AlteracaoHistorico } from '~/types/contratos'
import { tipoHistoricoValido } from '~/utils/historico'

type LinhaAlteracao = {
  id: string
  autor_id: string
  campo: string
  valor_anterior: string | null
  valor_novo: string | null
  alterado_em: string
}

type LinhaFrequencia = {
  id: string
  chamadas: { data_encontro: string, turmas: { atividade: string } | null } | null
}

const CADASTROS = {
  participante: 'participantes',
  familia: 'familias',
  doador: 'doadores',
} as const

const CAMPOS_COM_REFERENCIA = new Set(['familia_id', 'titular_consentimento_id'])

function dataBr(iso: string): string {
  const [ano, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${ano}`
}

export default defineEventHandler(async (event): Promise<AlteracaoHistorico[]> => {
  await exigirOperacao(event, 'consultar_historico')
  const tipo = getRouterParam(event, 'tipo')
  const id = getRouterParam(event, 'id')
  if (!tipoHistoricoValido(tipo)) {
    throw falhaValidacao('tipo', 'O histórico é de participante, família ou doador.')
  }
  if (!id) {
    throw falhaValidacao('id', 'Informe o cadastro.')
  }

  const cliente = await dbUsuario(event)
  const falhaConsulta = () => createError({ statusCode: 500, statusMessage: 'Não foi possível consultar o histórico de alterações.' })

  const { data: cadastro, error: erroCadastro } = await cliente
    .from(CADASTROS[tipo])
    .select('id')
    .eq('id', id)
    .maybeSingle()
  if (erroCadastro) throw falhaConsulta()
  if (!cadastro) {
    throw createError({ statusCode: 404, statusMessage: 'Cadastro não encontrado.' })
  }

  const colunas = 'id, autor_id, campo, valor_anterior, valor_novo, alterado_em'
  const { data: doCadastro, error } = await (
    tipo === 'participante'
      ? cliente.from('participantes_alteracoes').select(colunas).eq('participante_id', id)
      : tipo === 'familia'
        ? cliente.from('familias_alteracoes').select(colunas).eq('familia_id', id)
        : cliente.from('doadores_alteracoes').select(colunas).eq('doador_id', id)
  )
  if (error) throw falhaConsulta()

  const alteracoes: Array<LinhaAlteracao & { origem: 'cadastro' | 'frequencia', motivo: string | null, contexto: string | null }>
    = ((doCadastro ?? []) as LinhaAlteracao[]).map(a => ({ ...a, origem: 'cadastro', motivo: null, contexto: null }))

  if (tipo === 'participante') {
    const { data: frequencias, error: erroFrequencias } = await cliente
      .from('frequencias')
      .select('id, chamadas (data_encontro, turmas (atividade))')
      .eq('participante_id', id)
    if (erroFrequencias) throw falhaConsulta()

    const contextos = new Map(((frequencias ?? []) as unknown as LinhaFrequencia[]).map(f => [
      f.id,
      f.chamadas ? `${f.chamadas.turmas?.atividade ?? 'Turma'} · encontro de ${dataBr(f.chamadas.data_encontro)}` : null,
    ]))

    if (contextos.size) {
      const { data: daFrequencia, error: erroAlteracoes } = await cliente
        .from('frequencias_alteracoes')
        .select('id, frequencia_id, autor_id, campo, valor_anterior, valor_novo, motivo, alterado_em')
        .in('frequencia_id', [...contextos.keys()])
      if (erroAlteracoes) throw falhaConsulta()

      for (const a of daFrequencia ?? []) {
        alteracoes.push({ ...a, origem: 'frequencia', contexto: contextos.get(a.frequencia_id) ?? null })
      }
    }
  }

  const autores = new Map<string, string>()
  const idsAutores = [...new Set(alteracoes.map(a => a.autor_id))]
  if (idsAutores.length) {
    const { data: perfis, error: erroPerfis } = await cliente.from('perfis').select('id, nome').in('id', idsAutores)
    if (erroPerfis) throw falhaConsulta()
    for (const p of perfis ?? []) autores.set(p.id, p.nome)
  }

  const referencias = new Map<string, string>()
  const idsReferenciados = (campo: string) => [...new Set(alteracoes
    .filter(a => a.campo === campo)
    .flatMap(a => [a.valor_anterior, a.valor_novo])
    .filter((v): v is string => !!v))]

  const idsFamilias = idsReferenciados('familia_id')
  if (idsFamilias.length) {
    const { data: familias } = await cliente.from('familias').select('id, nome_responsavel').in('id', idsFamilias)
    for (const f of familias ?? []) referencias.set(f.id, `Família de ${f.nome_responsavel}`)
  }
  const idsTitulares = idsReferenciados('titular_consentimento_id')
  if (idsTitulares.length) {
    const { data: titulares } = await cliente.from('titulares_consentimento').select('id, nome').in('id', idsTitulares)
    for (const t of titulares ?? []) referencias.set(t.id, t.nome)
  }

  const resolver = (campo: string, valor: string | null) =>
    valor && CAMPOS_COM_REFERENCIA.has(campo) ? (referencias.get(valor) ?? valor) : valor

  return alteracoes
    .map(a => ({
      id: a.id,
      origem: a.origem,
      campo: a.campo,
      valorAnterior: resolver(a.campo, a.valor_anterior),
      valorNovo: resolver(a.campo, a.valor_novo),
      motivo: a.motivo,
      contexto: a.contexto,
      autor: autores.get(a.autor_id) ?? 'Usuário removido',
      alteradoEm: a.alterado_em,
    }))
    .sort((a, b) => b.alteradoEm.localeCompare(a.alteradoEm))
})
