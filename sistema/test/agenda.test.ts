import { describe, expect, it } from 'vitest'
import { normalizarFiltrosAgenda } from '../app/utils/agenda'

describe('RF05 consulta da agenda', () => {
  it('aceita consulta sem filtros', () => {
    expect(normalizarFiltrosAgenda({})).toEqual({
      filtros: {},
      erro: null,
    })
  })

  it('normaliza e mantém os três filtros informados', () => {
    expect(normalizarFiltrosAgenda({
      inicio: '2026-12-01',
      fim: '2026-12-31',
      tipo: ' Oficina ',
    })).toEqual({
      filtros: {
        inicio: '2026-12-01',
        fim: '2026-12-31',
        tipo: 'Oficina',
      },
      erro: null,
    })
  })

  it('aceita somente a data inicial', () => {
    expect(normalizarFiltrosAgenda({ inicio: '2026-12-01' }).filtros)
      .toEqual({ inicio: '2026-12-01' })
  })

  it('aceita somente a data final', () => {
    expect(normalizarFiltrosAgenda({ fim: '2026-12-31' }).filtros)
      .toEqual({ fim: '2026-12-31' })
  })

  it('recusa data em formato inválido', () => {
    expect(normalizarFiltrosAgenda({ inicio: '01/12/2026' }).erro)
      .toBe('A data inicial é inválida.')
  })

  it('recusa data inexistente no calendário', () => {
    expect(normalizarFiltrosAgenda({ fim: '2026-02-30' }).erro)
      .toBe('A data final é inválida.')
  })

  it('recusa período invertido', () => {
    expect(normalizarFiltrosAgenda({
      inicio: '2026-12-31',
      fim: '2026-12-01',
    }).erro).toBe('A data inicial não pode ser posterior à data final.')
  })

  it('recusa filtros com valores repetidos ou não textuais', () => {
    expect(normalizarFiltrosAgenda({ tipo: ['Oficina', 'Palestra'] }).erro)
      .toBe('Os filtros informados são inválidos.')
  })

  it('ignora tipo vazio ou composto apenas por espaços', () => {
    expect(normalizarFiltrosAgenda({ tipo: '   ' }).filtros)
      .toEqual({})
  })
})
