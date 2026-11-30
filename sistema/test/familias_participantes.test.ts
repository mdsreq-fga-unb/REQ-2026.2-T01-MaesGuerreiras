import { describe, expect, it } from 'vitest'
import {
  calcularIdade,
  ehSituacaoParticipante,
  falhaDoCadastro,
  filtroDeSituacao,
  filtroDeSituacaoFamilia,
  validarFamilia,
  validarParticipante,
  validarVinculoFamiliar,
  titularConsentimentoInformado,
} from '../app/utils/familias'
import { pode } from '../app/utils/permissoes'

describe('RF14 cadastro de famílias', () => {
  it('exige titular selecionado com consentimento vigente para cadastro e atendimento', () => {
    expect(titularConsentimentoInformado(undefined)).toBe(false)
    expect(titularConsentimentoInformado('   ')).toBe(false)
    expect(titularConsentimentoInformado('titular-1')).toBe(true)
  })

  it('Voluntário e Coordenação podem cadastrar família', () => {
    expect(pode('cadastrar_familia', 'voluntario')).toBe(true)
    expect(pode('cadastrar_familia', 'coordenacao')).toBe(true)
    expect(pode('cadastrar_familia', null)).toBe(false)
  })

  describe('RF19 filtro por situação', () => {
    it('aceita somente situações cadastradas para participantes', () => {
      expect(ehSituacaoParticipante('ativo')).toBe(true)
      expect(ehSituacaoParticipante('inativo')).toBe(true)
      expect(ehSituacaoParticipante('cancelado')).toBe(false)
    })
  })

  it('valida campos obrigatórios da família (RN04: responsável, telefone e endereço)', () => {
    expect(validarFamilia(null)?.campo).toBe('nomeResponsavel')
    expect(validarFamilia({
      nomeResponsavel: 'Maria Santos',
      telefone: '61988887777',
      logradouro: 'Rua 1, Casa 2',
      cidade: 'Itapoã',
    })).toBeNull()

    // Omissão de campos obrigatórios (CA-RF14-02)
    expect(validarFamilia({
      nomeResponsavel: '',
      telefone: '61988887777',
      logradouro: 'Rua 1',
      cidade: 'Itapoã',
    })?.campo).toBe('nomeResponsavel')

    expect(validarFamilia({
      nomeResponsavel: 'Maria',
      telefone: '',
      logradouro: 'Rua 1',
      cidade: 'Itapoã',
    })?.campo).toBe('telefone')

    expect(validarFamilia({
      nomeResponsavel: 'Maria',
      telefone: '61988887777',
      logradouro: '',
      cidade: 'Itapoã',
    })?.campo).toBe('logradouro')

    expect(validarFamilia({
      nomeResponsavel: 'Maria',
      telefone: '61988887777',
      logradouro: 'Rua 1',
      cidade: '',
    })?.campo).toBe('cidade')
  })

  it('permite cadastro com campos opcionais preenchidos ou vazios', () => {
    expect(validarFamilia({
      nomeResponsavel: 'Maria Santos',
      telefone: '61988887777',
      logradouro: 'Rua 1',
      complemento: 'Bloco B',
      cidade: 'Itapoã',
      numeroMoradores: 4,
      observacoes: 'Família atendida desde 2024',
    })).toBeNull()

    expect(validarFamilia({
      nomeResponsavel: 'Maria Santos',
      telefone: '61988887777',
      logradouro: 'Rua 1',
      cidade: 'Itapoã',
      numeroMoradores: 0,
    })?.campo).toBe('numeroMoradores')
  })
})

describe('RF16 cadastro de participantes', () => {
  it('Voluntário e Coordenação podem cadastrar participante', () => {
    expect(pode('cadastrar_participante', 'voluntario')).toBe(true)
    expect(pode('cadastrar_participante', 'coordenacao')).toBe(true)
  })

  it('valida campos obrigatórios do participante (RN05: nome e data de nascimento)', () => {
    expect(validarParticipante(null)?.campo).toBe('nome')
    expect(validarParticipante({
      nome: 'João Santos',
      dataNascimento: '2015-06-15',
    })).toBeNull()

    // Falha em nome (CA-RF16-02)
    expect(validarParticipante({
      nome: '',
      dataNascimento: '2015-06-15',
    })?.campo).toBe('nome')

    // Falha em data nascimento inválida ou futura (CA-RF16-02)
    expect(validarParticipante({
      nome: 'João',
      dataNascimento: '2015-02-31',
    })?.campo).toBe('dataNascimento')

    expect(validarParticipante({
      nome: 'João',
      dataNascimento: '2099-01-01',
    })?.campo).toBe('dataNascimento')
  })

  it('permite participante com telefone e observações opcionais', () => {
    expect(validarParticipante({
      nome: 'Lucas Santos',
      dataNascimento: '2012-03-10',
      telefone: '61999998888',
      observacoes: 'Alergia a amendoim',
    })).toBeNull()
  })
})

describe('RF18 vínculo familiar e responsável legal', () => {
  const ref = new Date('2026-11-01T00:00:00Z')

  it('calcula a idade corretamente', () => {
    expect(calcularIdade('2010-10-15', ref)).toBe(16)
    expect(calcularIdade('2005-05-01', ref)).toBe(21)
  })

  it('para menor de 18 anos, exige responsável legal ou motivo de exceção (RN08 / CA-RF18-02)', () => {
    // Menor com responsável legal
    expect(validarVinculoFamiliar({
      participanteId: 'p-1',
      familiaId: 'f-1',
      responsavelLegal: 'Marta Santos',
    }, '2012-05-10', ref)).toBeNull()

    // Menor com motivo de exceção (ex.: acolhimento)
    expect(validarVinculoFamiliar({
      participanteId: 'p-1',
      familiaId: 'f-1',
      motivoAusenciaResponsavel: 'Criança em instituição de acolhimento',
    }, '2012-05-10', ref)).toBeNull()

    // Menor sem responsável e sem motivo: recusado (CA-RF18-03)
    const recusa = validarVinculoFamiliar({
      participanteId: 'p-1',
      familiaId: 'f-1',
    }, '2012-05-10', ref)
    expect(recusa?.campo).toBe('responsavelLegal')
    expect(recusa?.mensagem).toContain('menor de 18 anos')
  })

  it('para maior de 18 anos, permite vínculo sem indicação de responsável', () => {
    expect(validarVinculoFamiliar({
      participanteId: 'p-2',
      familiaId: 'f-1',
    }, '2000-01-01', ref)).toBeNull()
  })
})

describe('RF17 atualizar e inativar participante', () => {
  it('a busca padrão traz só participantes ativos (CA-RF17-03 / RN06)', () => {
    expect(filtroDeSituacao(undefined)).toBe('ativo')
    expect(filtroDeSituacao('')).toBe('ativo')
    expect(filtroDeSituacao('inativo')).toBe('inativo')
    expect(filtroDeSituacao('todos')).toBe('todos')
    expect(filtroDeSituacao('cancelado')).toBeNull()
    expect(filtroDeSituacao(['ativo'])).toBeNull()
  })

  it('a alteração sem nome ou data de nascimento é recusada, e telefone e observações são opcionais (CA-RF17-02 / RN05)', () => {
    expect(validarParticipante({ nome: ' ', dataNascimento: '2000-01-01' })?.campo).toBe('nome')
    expect(validarParticipante({ nome: 'Ana Souza', dataNascimento: '' })?.campo).toBe('dataNascimento')
    expect(validarParticipante({ nome: 'Ana Souza', dataNascimento: '2000-01-01', telefone: null, observacoes: null })).toBeNull()
  })

  it('só a Coordenação inativa; Voluntário e Coordenação atualizam (CA-RF17-05)', () => {
    expect(pode('inativar_participante', 'coordenacao')).toBe(true)
    expect(pode('inativar_participante', 'voluntario')).toBe(false)
    expect(pode('atualizar_participante', 'voluntario')).toBe(true)
    expect(pode('atualizar_participante', 'coordenacao')).toBe(true)
    expect(pode('atualizar_participante', null)).toBe(false)
    expect(pode('inativar_participante', null)).toBe(false)
  })

  it('traduz as recusas do banco para o usuário', () => {
    expect(falhaDoCadastro({ message: 'só a coordenação inativa participantes' })?.status).toBe(403)
    expect(falhaDoCadastro({ message: 'participante inativo não pode ser alterado' })?.campo).toBe('situacao')
    expect(falhaDoCadastro({ message: 'outro erro' })).toBeNull()
    expect(falhaDoCadastro(null)).toBeNull()
  })
})

describe('RF15 atualizar e inativar família', () => {
  const familia = { nomeResponsavel: 'Maria Souza', telefone: '61999990000', logradouro: 'Quadra 1', cidade: 'Itapoã' }

  it('a busca padrão traz só famílias ativas (CA-RF15-03 / RN06)', () => {
    expect(filtroDeSituacaoFamilia(undefined)).toBe('ativa')
    expect(filtroDeSituacaoFamilia('inativa')).toBe('inativa')
    expect(filtroDeSituacaoFamilia('todas')).toBe('todas')
    expect(filtroDeSituacaoFamilia('ativo')).toBeNull()
  })

  it('a alteração sem responsável, telefone ou endereço é recusada; moradores e observações são opcionais (CA-RF15-02 / RN04)', () => {
    expect(validarFamilia({ ...familia, nomeResponsavel: ' ' })?.campo).toBe('nomeResponsavel')
    expect(validarFamilia({ ...familia, telefone: '' })?.campo).toBe('telefone')
    expect(validarFamilia({ ...familia, logradouro: '' })?.campo).toBe('logradouro')
    expect(validarFamilia({ ...familia, cidade: '' })?.campo).toBe('cidade')
    expect(validarFamilia({ ...familia, numeroMoradores: null, observacoes: null })).toBeNull()
  })

  it('só a Coordenação inativa; Voluntário e Coordenação atualizam (CA-RF15-05)', () => {
    expect(pode('inativar_familia', 'coordenacao')).toBe(true)
    expect(pode('inativar_familia', 'voluntario')).toBe(false)
    expect(pode('atualizar_familia', 'voluntario')).toBe(true)
    expect(pode('atualizar_familia', null)).toBe(false)
  })

  it('traduz as recusas do banco para o usuário', () => {
    expect(falhaDoCadastro({ message: 'só a coordenação inativa famílias' })?.status).toBe(403)
    expect(falhaDoCadastro({ message: 'família inativa não recebe novos vínculos' })?.campo).toBe('familiaId')
  })
})
