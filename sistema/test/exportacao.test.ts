import { describe, expect, it } from 'vitest'
import {
  celulaCsv,
  descreverPeriodo,
  gerarCsv,
  nomeArquivo,
  tabelaDoacoesDistribuidas,
  tabelaFrequencia,
} from '../app/utils/exportacao'
import { formatarValorHistorico, rotuloCampo, tipoHistoricoValido } from '../app/utils/historico'
import { pode } from '../app/utils/permissoes'
import { statusAcessoDireto } from '../app/utils/servicos'

describe('RF38 exportação em CSV', () => {
  it('gera CSV com BOM, separador ponto e vírgula e acentos preservados (CA-RF38-04)', () => {
    const csv = gerarCsv({
      titulo: 'Doações distribuídas',
      filtros: [],
      colunas: ['Categoria', 'Destinatário', 'Quantidade', 'Unidade'],
      linhas: [['Feijão', 'Família de Conceição', '2,5', 'kg']],
    })
    expect(csv.startsWith('\uFEFF')).toBe(true)
    expect(csv).toBe('\uFEFFCategoria;Destinatário;Quantidade;Unidade\r\nFeijão;Família de Conceição;2,5;kg\r\n')
  })

  it('protege células com separador, aspas e quebra de linha', () => {
    expect(celulaCsv('arroz; feijão')).toBe('"arroz; feijão"')
    expect(celulaCsv('diz "oi"')).toBe('"diz ""oi"""')
    expect(celulaCsv('linha 1\nlinha 2')).toBe('"linha 1\nlinha 2"')
  })

  it('neutraliza fórmulas digitadas em nomes', () => {
    expect(celulaCsv('=HYPERLINK("x")')).toBe('"\'=HYPERLINK(""x"")"')
    expect(celulaCsv('+5561')).toBe('\'+5561')
  })

  it('mantém as linhas e os filtros do relatório gerado (CA-RF38-02)', () => {
    const tabela = tabelaDoacoesDistribuidas({
      itens: [
        { id: '1', data: '2026-11-10', categoriaId: 'c', categoria: 'Arroz', unidade: 'quilo', destinoTipo: 'familia', destinoId: 'f', destino: 'Ana', quantidade: 1.5 },
        { id: '2', data: '2026-11-11', categoriaId: 'c', categoria: 'Arroz', unidade: 'quilo', destinoTipo: 'turma', destinoId: 't', destino: 'Costura', quantidade: 2 },
      ],
      totais: [],
    }, [{ rotulo: 'Período', valor: '10/11/2026 a 11/11/2026' }])
    expect(tabela.filtros).toEqual([{ rotulo: 'Período', valor: '10/11/2026 a 11/11/2026' }])
    expect(tabela.linhas).toEqual([
      ['10/11/2026', 'Arroz', 'Família', 'Ana', '1,5', 'kg'],
      ['11/11/2026', 'Arroz', 'Turma', 'Costura', '2', 'kg'],
    ])
  })

  it('exporta a grade de frequência com o mesmo rótulo da tela', () => {
    const tabela = tabelaFrequencia({
      turma: { id: 't', atividade: 'Costura' },
      encontros: [{ chamadaId: 'a', data: '2026-11-03' }, { chamadaId: 'b', data: '2026-11-10' }],
      participantes: [{ id: 'p', nome: 'Bia', presencas: 1, faltas: 0, justificadas: 0, registros: { a: 'presente' } }],
    }, [])
    expect(tabela.colunas).toEqual(['Participante', '03/11/2026', '10/11/2026', 'Presenças', 'Faltas', 'Justificadas'])
    expect(tabela.linhas).toEqual([['Bia', 'P', '—', '1', '0', '0']])
  })

  it('nomeia o arquivo sem acentos e descreve o período', () => {
    expect(nomeArquivo('Doações distribuídas', 'csv', '2026-11-29')).toBe('doacoes-distribuidas-2026-11-29.csv')
    expect(descreverPeriodo('', '')).toBe('Todo o período')
    expect(descreverPeriodo('2026-11-01', '2026-11-01')).toBe('01/11/2026')
    expect(descreverPeriodo('2026-11-01', '')).toBe('a partir de 01/11/2026')
  })

  it('a exportação usa os relatórios restritos à Coordenação (CA-RF38-05)', () => {
    expect(statusAcessoDireto('gerar_relatorio', 'voluntario')).toBe(403)
    expect(statusAcessoDireto('gerar_relatorio', null)).toBe(401)
  })
})

describe('RF44 histórico de alterações', () => {
  it('só a Coordenação consulta o histórico, inclusive por acesso direto (CA-RF44-06)', () => {
    expect(pode('consultar_historico', 'coordenacao')).toBe(true)
    expect(pode('consultar_historico', 'voluntario')).toBe(false)
    expect(statusAcessoDireto('consultar_historico', 'voluntario')).toBe(403)
    expect(statusAcessoDireto('consultar_historico', null)).toBe(401)
  })

  it('aceita só os tipos de cadastro abrangidos', () => {
    expect(tipoHistoricoValido('participante')).toBe(true)
    expect(tipoHistoricoValido('familia')).toBe(true)
    expect(tipoHistoricoValido('doador')).toBe(true)
    expect(tipoHistoricoValido('turma')).toBe(false)
    expect(tipoHistoricoValido('toString')).toBe(false)
  })

  it('apresenta os valores de frequência e de cadastro de forma legível (CA-RF44-02, CA-RF44-04)', () => {
    expect(rotuloCampo('presente')).toBe('Presença')
    expect(formatarValorHistorico('presente', 'false')).toBe('Falta')
    expect(formatarValorHistorico('presente', 'true')).toBe('Presente')
    expect(formatarValorHistorico('justificada', 'true')).toBe('Sim')
    expect(formatarValorHistorico('data_nascimento', '2015-03-09')).toBe('09/03/2015')
    expect(formatarValorHistorico('tipo', 'organizacao')).toBe('Organização')
    expect(formatarValorHistorico('situacao', 'inativo')).toBe('Inativo')
    expect(formatarValorHistorico('telefone', null)).toBe('—')
  })
})
