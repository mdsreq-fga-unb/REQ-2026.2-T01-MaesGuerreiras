export type CriterioAtendimento = 'doacao_ou_frequencia' | 'doacao' | 'frequencia'

export const CRITERIO_ATENDIMENTO: CriterioAtendimento = 'doacao_ou_frequencia'

export const DESCRICAO_CRITERIO: Record<CriterioAtendimento, string> = {
  doacao_ou_frequencia: 'recebeu doação ou teve alguém presente numa chamada no período',
  doacao: 'recebeu doação no período',
  frequencia: 'teve alguém presente numa chamada no período',
}

export type OrigemAtendimento = 'doacao' | 'frequencia'

export type Atendimento = { familiaId: string, data: string, origem: OrigemAtendimento }

export type FamiliaAtendida = {
  familiaId: string
  doacoes: number
  presencas: number
  primeiroAtendimento: string
  ultimoAtendimento: string
}

export function origemConta(origem: OrigemAtendimento, criterio: CriterioAtendimento = CRITERIO_ATENDIMENTO): boolean {
  return criterio === 'doacao_ou_frequencia' || criterio === origem
}

export function agruparFamiliasAtendidas(
  atendimentos: Atendimento[],
  criterio: CriterioAtendimento = CRITERIO_ATENDIMENTO,
): FamiliaAtendida[] {
  const porFamilia = new Map<string, FamiliaAtendida>()
  for (const a of atendimentos) {
    if (!origemConta(a.origem, criterio)) continue
    const atual = porFamilia.get(a.familiaId) ?? {
      familiaId: a.familiaId,
      doacoes: 0,
      presencas: 0,
      primeiroAtendimento: a.data,
      ultimoAtendimento: a.data,
    }
    if (a.origem === 'doacao') atual.doacoes++
    else atual.presencas++
    if (a.data < atual.primeiroAtendimento) atual.primeiroAtendimento = a.data
    if (a.data > atual.ultimoAtendimento) atual.ultimoAtendimento = a.data
    porFamilia.set(a.familiaId, atual)
  }
  return [...porFamilia.values()]
}

export function totalDeAtendimentos(familias: FamiliaAtendida[]): number {
  return familias.reduce((soma, f) => soma + f.doacoes + f.presencas, 0)
}

export function periodoDoMes(hoje: string): { inicio: string, fim: string } {
  return { inicio: `${hoje.slice(0, 7)}-01`, fim: hoje }
}
