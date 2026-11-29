import { describe, expect, it } from 'vitest'
import { validarItemNecessario } from '../app/utils/doacoes'
import { pode } from '../app/utils/permissoes'
import {
  atingiuLimiteDeFaltas,
  faltasSeguidasSemJustificativa,
  resumirFrequencia,
  situacaoDoRegistro,
  totaisPorCategoria,
  validarPeriodo,
} from '../app/utils/relatorios'

const presente = (data: string) => ({ data, presente: true, justificada: false })
const falta = (data: string) => ({ data, presente: false, justificada: false })
const justificada = (data: string) => ({ data, presente: false, justificada: true })

describe('relatórios: período e acesso', () => {
  it('só a Coordenação gera relatórios e vê os sinalizados (CA-RF33-05, CA-RF35-05, CA-RF32-05)', () => {
    expect(pode('gerar_relatorio', 'coordenacao')).toBe(true)
    expect(pode('gerar_relatorio', 'voluntario')).toBe(false)
    expect(pode('consultar_sinalizados', 'voluntario')).toBe(false)
    expect(pode('consultar_sinalizados', null)).toBe(false)
  })

  it('aceita período aberto e recusa fim antes do início', () => {
    expect(validarPeriodo('', '')).toBeNull()
    expect(validarPeriodo('2026-11-01', '')).toBeNull()
    expect(validarPeriodo('2026-11-10', '2026-11-01')?.campo).toBe('fim')
    expect(validarPeriodo('2026-13-01', '')?.campo).toBe('inicio')
  })
})

describe('RF33 relatório de doações recebidas', () => {
  it('soma só dentro da mesma categoria, sem misturar unidades (CA-RF33-03 / RN02)', () => {
    const totais = totaisPorCategoria([
      { categoriaId: 'c1', categoria: 'Arroz', unidade: 'quilo', quantidade: 2.5 },
      { categoriaId: 'c2', categoria: 'Fralda', unidade: 'pacote', quantidade: 3 },
      { categoriaId: 'c1', categoria: 'Arroz', unidade: 'quilo', quantidade: 0.1 },
    ])
    expect(totais).toEqual([
      { categoriaId: 'c1', categoria: 'Arroz', unidade: 'quilo', quantidade: 2.6 },
      { categoriaId: 'c2', categoria: 'Fralda', unidade: 'pacote', quantidade: 3 },
    ])
  })

  it('sem recebimentos, não há totais (CA-RF33-04)', () => {
    expect(totaisPorCategoria([])).toEqual([])
  })
})

describe('RF35 relatório de frequência por turma', () => {
  it('mantém a falta justificada identificável (CA-RF35-03 / RN16)', () => {
    expect(situacaoDoRegistro(presente('x'))).toBe('presente')
    expect(situacaoDoRegistro(falta('x'))).toBe('falta')
    expect(situacaoDoRegistro(justificada('x'))).toBe('justificada')
    expect(resumirFrequencia([presente('a'), falta('b'), justificada('c'), presente('d')]))
      .toEqual({ presencas: 2, faltas: 1, justificadas: 1 })
  })
})

describe('RF32 sinalização por faltas seguidas', () => {
  it('três faltas seguidas sem justificativa sinalizam (CA-RF32-01 / RN18)', () => {
    expect(atingiuLimiteDeFaltas([presente('2026-11-01'), falta('2026-11-03'), falta('2026-11-05'), falta('2026-11-08')])).toBe(true)
  })

  it('duas faltas seguidas não bastam (CA-RF32-02)', () => {
    expect(atingiuLimiteDeFaltas([falta('2026-11-01'), presente('2026-11-03'), falta('2026-11-05'), falta('2026-11-08')])).toBe(false)
    expect(faltasSeguidasSemJustificativa([falta('2026-11-05'), falta('2026-11-08')])).toBe(2)
  })

  it('falta justificada não conta e interrompe a sequência (CA-RF32-03 / RN16)', () => {
    expect(atingiuLimiteDeFaltas([falta('2026-11-01'), falta('2026-11-03'), justificada('2026-11-05'), falta('2026-11-08')])).toBe(false)
    expect(faltasSeguidasSemJustificativa([falta('2026-11-01'), falta('2026-11-03'), justificada('2026-11-05'), falta('2026-11-08')])).toBe(1)
  })

  it('a ordem é a das datas, não a de registro', () => {
    expect(atingiuLimiteDeFaltas([falta('2026-11-08'), presente('2026-11-01'), falta('2026-11-05'), falta('2026-11-03')])).toBe(true)
  })

  it('uma justificativa posterior tira a sinalização, porque o cálculo usa o registro vigente', () => {
    const antes = [falta('2026-11-03'), falta('2026-11-05'), falta('2026-11-08')]
    const depois = [falta('2026-11-03'), justificada('2026-11-05'), falta('2026-11-08')]
    expect(atingiuLimiteDeFaltas(antes)).toBe(true)
    expect(atingiuLimiteDeFaltas(depois)).toBe(false)
  })
})

describe('RF13 lista pública de itens necessários', () => {
  it('só a Coordenação inclui e remove itens (CA-RF13-05)', () => {
    expect(pode('publicar_itens_necessarios', 'coordenacao')).toBe(true)
    expect(pode('publicar_itens_necessarios', 'voluntario')).toBe(false)
    expect(pode('publicar_itens_necessarios', null)).toBe(false)
  })

  it('exige categoria e aceita item sem quantidade (CA-RF13-01, CA-RF13-02)', () => {
    expect(validarItemNecessario({ categoriaId: '' })?.campo).toBe('categoriaId')
    expect(validarItemNecessario({ categoriaId: 'c1' })).toBeNull()
    expect(validarItemNecessario({ categoriaId: 'c1', quantidade: null })).toBeNull()
    expect(validarItemNecessario({ categoriaId: 'c1', quantidade: 10 })).toBeNull()
    expect(validarItemNecessario({ categoriaId: 'c1', quantidade: 0 })?.campo).toBe('quantidade')
  })
})
