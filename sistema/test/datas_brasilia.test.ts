import { describe, expect, it } from 'vitest'
import { dataHojeBrasilia } from '../app/utils/datas'
import { validarParticipante } from '../app/utils/familias'
import { validarAberturaChamada, validarCorrecaoFrequencia } from '../app/utils/frequencias'

const noite = new Date('2026-12-01T01:30:00Z')

describe('data de hoje no horário de Brasília', () => {
  it('às 22h30 de Brasília ainda é o mesmo dia, embora em UTC já seja o seguinte', () => {
    expect(noite.toISOString().slice(0, 10)).toBe('2026-12-01')
    expect(dataHojeBrasilia(noite)).toBe('2026-11-30')
  })

  it('a chamada aberta à noite usa a data de Brasília (RF27, RN15)', () => {
    const hoje = dataHojeBrasilia(noite)
    expect(validarAberturaChamada({ turmaId: 't', dataEncontro: hoje }, hoje, ['segunda'])).toBeNull()
  })

  it('o voluntário corrige à noite a chamada que fez no mesmo dia (RF30, RN17)', () => {
    const resultado = validarCorrecaoFrequencia(
      'voluntario',
      'v1',
      { registradoPor: 'v1', registradoEm: noite.toISOString(), presente: false, justificada: false },
      '2026-11-30',
      { presente: true },
      dataHojeBrasilia(noite),
    )
    expect(resultado.falha).toBeNull()
  })

  it('a data de nascimento de hoje não é tratada como futura à noite', () => {
    expect(validarParticipante({ nome: 'Ana', dataNascimento: dataHojeBrasilia() })?.campo).not.toBe('dataNascimento')
  })
})

describe('RF27 chamada dentro do período da turma', () => {
  const periodo = { inicio: '2026-12-30', termino: '2027-03-30' }

  it('recusa abrir a chamada antes do início da turma', () => {
    expect(validarAberturaChamada({ turmaId: 't', dataEncontro: '2026-11-30' }, '2026-11-30', ['segunda'], periodo)?.mensagem)
      .toContain('ainda não começou')
  })

  it('recusa abrir a chamada depois do término da turma', () => {
    expect(validarAberturaChamada({ turmaId: 't', dataEncontro: '2027-03-31' }, '2027-03-31', ['quarta'], periodo)?.campo)
      .toBe('dataEncontro')
  })

  it('aceita a chamada no dia de encontro dentro do período', () => {
    expect(validarAberturaChamada({ turmaId: 't', dataEncontro: '2027-01-04' }, '2027-01-04', ['segunda'], periodo)).toBeNull()
  })
})
