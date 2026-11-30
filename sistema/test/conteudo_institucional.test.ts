import { describe, expect, it } from 'vitest'
import { prepararConteudoInstitucional } from '../app/utils/conteudo-institucional'

const conteudoCompleto = {
  historico: 'Histórico original',
  missao: 'Missão original',
  endereco: 'Endereço original',
  contatos: [
    { tipo: 'Telefone', informacao: '61999999999' },
  ],
}

describe('RF02 atualizar conteúdo institucional', () => {
  it('aceita atualização de apenas um campo', () => {
    const resultado = prepararConteudoInstitucional(
      { missao: 'Nova missão' },
      true,
    )

    expect(resultado.erro).toBeNull()
    expect(resultado.dados).toEqual({ missao: 'Nova missão' })
  })

  it('preserva os campos que não foram enviados', () => {
    const resultado = prepararConteudoInstitucional(
      { endereco: 'Novo endereço' },
      true,
    )

    expect(resultado.dados).toEqual({
      endereco: 'Novo endereço',
    })

    expect(resultado.dados).not.toHaveProperty('historico')
    expect(resultado.dados).not.toHaveProperty('missao')
    expect(resultado.dados).not.toHaveProperty('contatos')
  })

  it('aceita atualização de vários campos', () => {
    const resultado = prepararConteudoInstitucional(
      {
        historico: 'Novo histórico',
        missao: 'Nova missão',
      },
      true,
    )

    expect(resultado.erro).toBeNull()
    expect(resultado.dados).toEqual({
      historico: 'Novo histórico',
      missao: 'Nova missão',
    })
  })

  it('recusa corpo vazio', () => {
    const resultado = prepararConteudoInstitucional({}, true)

    expect(resultado.dados).toBeNull()
    expect(resultado.erro?.campo).toBe('corpo')
  })

  it('recusa campos inválidos', () => {
    const resultado = prepararConteudoInstitucional(
      { missao: '   ' },
      true,
    )

    expect(resultado.erro?.campo).toBe('missao')
  })

  it('recusa contatos vazios ou incompletos', () => {
    expect(
      prepararConteudoInstitucional({ contatos: [] }, true).erro?.campo,
    ).toBe('contatos')

    expect(
      prepararConteudoInstitucional({
        contatos: [{ tipo: 'Telefone', informacao: '' }],
      }, true).erro?.campo,
    ).toBe('contatos')
  })

  it('exige todos os campos na primeira publicação', () => {
    const resultado = prepararConteudoInstitucional(
      { missao: 'Nova missão' },
      false,
    )

    expect(resultado.dados).toBeNull()
    expect(resultado.erro?.campo).toBe('historico')
  })

  it('aceita todos os campos na primeira publicação', () => {
    const resultado = prepararConteudoInstitucional(
      conteudoCompleto,
      false,
    )

    expect(resultado.erro).toBeNull()
    expect(resultado.dados).toEqual(conteudoCompleto)
  })

  it('recusa campos não reconhecidos', () => {
    const resultado = prepararConteudoInstitucional(
      { missao: 'Nova missão', outroCampo: 'valor' },
      true,
    )

    expect(resultado.erro?.campo).toBe('outroCampo')
  })
})
