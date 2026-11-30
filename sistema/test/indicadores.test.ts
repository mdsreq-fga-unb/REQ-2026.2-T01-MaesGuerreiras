import { describe, expect, it } from 'vitest'
import { tabelaFamiliasAtendidas } from '../app/utils/exportacao'
import { agruparFamiliasAtendidas, periodoDoMes, totalDeAtendimentos, type Atendimento } from '../app/utils/indicadores'
import { pode } from '../app/utils/permissoes'
import { statusAcessoDireto } from '../app/utils/servicos'

const atendimentos: Atendimento[] = [
  { familiaId: 'a', data: '2026-11-03', origem: 'doacao' },
  { familiaId: 'a', data: '2026-11-10', origem: 'frequencia' },
  { familiaId: 'a', data: '2026-11-17', origem: 'frequencia' },
  { familiaId: 'b', data: '2026-11-05', origem: 'doacao' },
  { familiaId: 'c', data: '2026-11-12', origem: 'frequencia' },
]

describe('RF36 famílias atendidas', () => {
  it('conta cada família uma vez, com doações, presenças e datas (CA-RF36-01, CA-RF36-02)', () => {
    const familias = agruparFamiliasAtendidas(atendimentos, 'doacao_ou_frequencia')
    expect(familias).toHaveLength(3)
    expect(familias.find(f => f.familiaId === 'a')).toEqual({
      familiaId: 'a',
      doacoes: 1,
      presencas: 2,
      primeiroAtendimento: '2026-11-03',
      ultimoAtendimento: '2026-11-17',
    })
    expect(totalDeAtendimentos(familias)).toBe(5)
  })

  it('segue o critério de atendimento escolhido', () => {
    expect(agruparFamiliasAtendidas(atendimentos, 'doacao').map(f => f.familiaId).sort()).toEqual(['a', 'b'])
    expect(agruparFamiliasAtendidas(atendimentos, 'frequencia').map(f => f.familiaId).sort()).toEqual(['a', 'c'])
  })

  it('sem atendimento no período, nenhuma família aparece (CA-RF36-03, CA-RF36-05)', () => {
    expect(agruparFamiliasAtendidas([])).toEqual([])
  })

  it('só a Coordenação gera o relatório (CA-RF36-06)', () => {
    expect(statusAcessoDireto('gerar_relatorio', 'voluntario')).toBe(403)
  })

  it('exporta a família inativada com a situação', () => {
    const tabela = tabelaFamiliasAtendidas({
      criterio: 'x',
      familias: [{ familiaId: 'a', nome: 'Rosa', telefone: '61999990000', situacao: 'inativa', doacoes: 1, presencas: 0, primeiroAtendimento: '2026-11-03', ultimoAtendimento: '2026-11-03' }],
    }, [])
    expect(tabela.linhas).toEqual([['Rosa', '61999990000', 'Inativa', '1', '0', '03/11/2026', '03/11/2026']])
  })
})

describe('RF37 painel de indicadores', () => {
  it('só a Coordenação consulta o painel, inclusive por acesso direto (CA-RF37-06)', () => {
    expect(pode('consultar_painel', 'coordenacao')).toBe(true)
    expect(pode('consultar_painel', 'voluntario')).toBe(false)
    expect(statusAcessoDireto('consultar_painel', 'voluntario')).toBe(403)
    expect(statusAcessoDireto('consultar_painel', null)).toBe(401)
  })

  it('abre com o mês corrente até hoje (CA-RF37-02)', () => {
    expect(periodoDoMes('2026-11-30')).toEqual({ inicio: '2026-11-01', fim: '2026-11-30' })
  })
})
