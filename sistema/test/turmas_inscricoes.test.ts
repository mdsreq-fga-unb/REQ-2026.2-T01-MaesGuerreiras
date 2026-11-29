import { describe, expect, it } from 'vitest'
import { pode } from '../app/utils/permissoes'
import {
  avisoDaListaDeEspera,
  falhaDoBanco,
  MOTIVOS_CANCELAMENTO,
  rotuloDoMotivo,
  vagasLivres,
  validarCancelamento,
  encerramentoAntecipado,
  validarEncerramento,
  validarInscricao,
  validarReducaoDeVagas,
  validarTurma,
} from '../app/utils/turmas'

describe('RF03 cadastro de atividades na agenda', () => {
  it('apenas Coordenação pode cadastrar atividades', () => {
    expect(pode('cadastrar_atividade', 'coordenacao')).toBe(true)
    expect(pode('cadastrar_atividade', 'voluntario')).toBe(false)
    expect(pode('cadastrar_atividade', null)).toBe(false)
  })
})
describe('RF20 cadastro de turmas', () => {
  it('apenas Coordenação pode cadastrar turma (CA-RF20-04)', () => {
    expect(pode('cadastrar_turma', 'coordenacao')).toBe(true)
    expect(pode('cadastrar_turma', 'voluntario')).toBe(false)
    expect(pode('cadastrar_turma', null)).toBe(false)
  })

  it('aceita turma com dados completos e término posterior ao início (CA-RF20-01 / RN09)', () => {
    expect(validarTurma({
      atividade: 'Costura Criativa',
      dataInicio: '2026-11-10',
      dataTermino: '2026-12-20',
      diasSemana: ['terca', 'quinta'],
      horario: '14:00 - 16:00',
      vagas: 15,
    })).toBeNull()
  })

  it('recusa turma se término for anterior ou igual ao início (CA-RF20-02 / RN09)', () => {
    const igual = validarTurma({
      atividade: 'Costura',
      dataInicio: '2026-11-10',
      dataTermino: '2026-11-10',
      diasSemana: ['terca'],
      horario: '14:00',
      vagas: 10,
    })
    expect(igual?.campo).toBe('dataTermino')
    expect(igual?.mensagem).toContain('posterior')

    const anterior = validarTurma({
      atividade: 'Costura',
      dataInicio: '2026-11-10',
      dataTermino: '2026-11-05',
      diasSemana: ['terca'],
      horario: '14:00',
      vagas: 10,
    })
    expect(anterior?.campo).toBe('dataTermino')
  })

  it('recusa campos ausentes e vagas inválidas', () => {
    expect(validarTurma(null)?.campo).toBe('atividade')
    expect(validarTurma({
      atividade: '',
      dataInicio: '2026-11-10',
      dataTermino: '2026-12-10',
      diasSemana: ['segunda'],
      horario: '10:00',
      vagas: 5,
    })?.campo).toBe('atividade')

    expect(validarTurma({
      atividade: 'Artes',
      dataInicio: '2026-11-10',
      dataTermino: '2026-12-10',
      diasSemana: [],
      horario: '10:00',
      vagas: 5,
    })?.campo).toBe('diasSemana')

    expect(validarTurma({
      atividade: 'Artes',
      dataInicio: '2026-11-10',
      dataTermino: '2026-12-10',
      diasSemana: ['quarta'],
      horario: '10:00',
      vagas: 0,
    })?.campo).toBe('vagas')
  })
})

describe('RF23 inscrição de participantes em turmas', () => {
  const turmaComVaga = { vagas: 10 }
  const participanteAtivo = { situacao: 'ativo' }
  const participanteInativo = { situacao: 'inativo' }

  it('Voluntário e Coordenação inscrevem participante (CA-RF23-01)', () => {
    expect(pode('inscrever_participante', 'voluntario')).toBe(true)
    expect(pode('inscrever_participante', 'coordenacao')).toBe(true)
  })

  it('inscreve participante ativo em turma com vaga (CA-RF23-01 / RN12)', () => {
    expect(validarInscricao(
      { turmaId: 't-1', participanteId: 'p-1' },
      participanteAtivo,
      turmaComVaga,
      5, // 5 ocupadas de 10
    )).toBeNull()
  })

  it('recusa inscrição de participante inativo com motivo (CA-RF23-02 / RN12)', () => {
    const recusa = validarInscricao(
      { turmaId: 't-1', participanteId: 'p-2' },
      participanteInativo,
      turmaComVaga,
      2,
    )
    expect(recusa?.campo).toBe('participanteId')
    expect(recusa?.mensagem).toContain('inativo')
  })

  it('recusa inscrição se turma estiver cheia (CA-RF23-03 / RN12)', () => {
    const recusa = validarInscricao(
      { turmaId: 't-1', participanteId: 'p-1' },
      participanteAtivo,
      turmaComVaga,
      10, // 10 ocupadas de 10
    )
    expect(recusa?.campo).toBe('turmaId')
    expect(recusa?.mensagem).toContain('cheia')
  })
})

describe('RF25 lista de espera na inscrição', () => {
  const ativo = { situacao: 'ativo' }
  const turma = { vagas: 2 }
  const entrada = { turmaId: 't-1', participanteId: 'p-1' }

  it('turma cheia oferece a lista de espera (CA-RF25-05)', () => {
    expect(validarInscricao(entrada, ativo, turma, 2)?.mensagem).toContain('lista de espera')
  })

  it('com fila, o voluntário não preenche a vaga (CA-RF25-04 / RN14)', () => {
    const recusa = validarInscricao(entrada, ativo, turma, 1, { primeiro: 'p-1', podeConfirmar: false })
    expect(recusa?.mensagem).toContain('Coordenação confirma')
  })

  it('a Coordenação confirma só o primeiro da fila (CA-RF25-04)', () => {
    expect(validarInscricao(entrada, ativo, turma, 1, { primeiro: 'p-9', podeConfirmar: true })?.mensagem).toContain('primeiro')
    expect(validarInscricao(entrada, ativo, turma, 1, { primeiro: 'p-1', podeConfirmar: true })).toBeNull()
  })

  it('sem fila, a inscrição segue a RN12', () => {
    expect(validarInscricao(entrada, ativo, turma, 1, { primeiro: null, podeConfirmar: false })).toBeNull()
  })

  it('avisa a Coordenação só quando há vaga livre e alguém aguardando (CA-RF25-03)', () => {
    expect(avisoDaListaDeEspera({ vagas: 2, totalInscritos: 1, aguardando: 3 })).toBe('1 vaga livre e 3 participantes aguardando na lista de espera. Confirme a inscrição pela ordem da fila.')
    expect(avisoDaListaDeEspera({ vagas: 2, totalInscritos: 2, aguardando: 3 })).toBeNull()
    expect(avisoDaListaDeEspera({ vagas: 4, totalInscritos: 1, aguardando: 0 })).toBeNull()
    expect(vagasLivres({ vagas: 2, totalInscritos: 5 })).toBe(0)
  })

  it('traduz as recusas do banco para mensagens da tela', () => {
    expect(falhaDoBanco({ message: 'lista de espera: a vaga é do primeiro da fila' })?.mensagem).toContain('primeiro')
    expect(falhaDoBanco({ message: 'duplicate key value violates unique constraint "lista_espera_aguardando_unica"' })?.mensagem).toContain('já está na lista de espera')
    expect(falhaDoBanco({ message: 'outra coisa' })).toBeNull()
    expect(falhaDoBanco(null)).toBeNull()
  })

  it('Voluntário e Coordenação registram na fila e consultam inscritos (CA-RF25-06 / CA-RF26-05)', () => {
    for (const perfil of ['voluntario', 'coordenacao'] as const) {
      expect(pode('registrar_lista_espera', perfil)).toBe(true)
      expect(pode('consultar_inscritos', perfil)).toBe(true)
    }
    expect(pode('registrar_lista_espera', null)).toBe(false)
    expect(pode('consultar_inscritos', null)).toBe(false)
  })
})

describe('RF24 cancelamento de inscrição', () => {
  it('oferece os cinco motivos da RN13 (CA-RF24-02)', () => {
    expect(MOTIVOS_CANCELAMENTO.map(m => m.rotulo)).toEqual([
      'Desistência',
      'Mudança de endereço',
      'Conflito de horário',
      'Desligamento da associação',
      'Outro',
    ])
    expect(rotuloDoMotivo('desligamento')).toBe('Desligamento da associação')
  })

  it('recusa sem motivo ou com motivo fora da lista (CA-RF24-03)', () => {
    expect(validarCancelamento({})?.campo).toBe('motivo')
    expect(validarCancelamento(null)?.campo).toBe('motivo')
    expect(validarCancelamento({ motivo: 'mudou' })?.campo).toBe('motivo')
  })

  it('exige explicação só para "outro" (CA-RF24-03)', () => {
    expect(validarCancelamento({ motivo: 'outro', detalhe: '  ' })?.campo).toBe('detalhe')
    expect(validarCancelamento({ motivo: 'outro', detalhe: 'Vai cuidar da mãe' })).toBeNull()
    expect(validarCancelamento({ motivo: 'desistencia' })).toBeNull()
  })

  it('Voluntário e Coordenação cancelam; sem login, não (CA-RF24-01 / CA-RF24-06)', () => {
    expect(pode('cancelar_inscricao', 'voluntario')).toBe(true)
    expect(pode('cancelar_inscricao', 'coordenacao')).toBe(true)
    expect(pode('cancelar_inscricao', null)).toBe(false)
  })
})

describe('RF21 atualizar turma', () => {
  const turma = { atividade: 'Crochê', dataInicio: '2026-12-01', dataTermino: '2027-02-01', diasSemana: ['terca'], horario: '14:00', vagas: 10 }

  it('só a Coordenação atualiza turmas (CA-RF21-06)', () => {
    expect(pode('atualizar_turma', 'coordenacao')).toBe(true)
    expect(pode('atualizar_turma', 'voluntario')).toBe(false)
    expect(pode('atualizar_turma', null)).toBe(false)
  })

  it('término igual ou anterior ao início é recusado (CA-RF21-02 / RN09)', () => {
    expect(validarTurma({ ...turma, dataTermino: turma.dataInicio })?.campo).toBe('dataTermino')
    expect(validarTurma({ ...turma, dataTermino: '2026-11-30' })?.campo).toBe('dataTermino')
    expect(validarTurma(turma)).toBeNull()
  })

  it('vagas abaixo dos inscritos são recusadas, informando o total (CA-RF21-03 / RN10)', () => {
    expect(validarReducaoDeVagas(4, 5)?.mensagem).toContain('5 inscritos')
    expect(validarReducaoDeVagas(0, 1)?.mensagem).toContain('1 inscrito.')
  })

  it('vagas podem cair até o número de inscritos (CA-RF21-04)', () => {
    expect(validarReducaoDeVagas(5, 5)).toBeNull()
    expect(validarReducaoDeVagas(8, 5)).toBeNull()
  })

  it('o aumento de vagas com fila avisa a Coordenação, sem inscrever ninguém (CA-RF21-05 / RN14)', () => {
    expect(avisoDaListaDeEspera({ vagas: 12, totalInscritos: 10, aguardando: 3 })).toContain('2 vagas livres e 3 participantes aguardando')
    expect(avisoDaListaDeEspera({ vagas: 10, totalInscritos: 10, aguardando: 3 })).toBeNull()
  })

  it('traduz as recusas do banco', () => {
    expect(falhaDoBanco({ message: 'vagas abaixo dos inscritos: 5' })?.campo).toBe('vagas')
    expect(falhaDoBanco({ message: 'new row violates check constraint "turma_termino_apos_inicio"' })?.campo).toBe('dataTermino')
  })
})

describe('RF22 encerrar turma', () => {
  const turma = { dataInicio: '2026-11-01', dataTermino: '2026-12-15' }
  const hoje = '2026-11-29'

  it('só a Coordenação encerra turmas (CA-RF22-05)', () => {
    expect(pode('encerrar_turma', 'coordenacao')).toBe(true)
    expect(pode('encerrar_turma', 'voluntario')).toBe(false)
    expect(pode('encerrar_turma', null)).toBe(false)
  })

  it('sem data o encerramento não é concluído (CA-RF22-03)', () => {
    expect(validarEncerramento({ data: '' }, turma, hoje)?.campo).toBe('data')
    expect(validarEncerramento(null, turma, hoje)?.campo).toBe('data')
  })

  it('encerramento antecipado exige motivo (CA-RF22-02, CA-RF22-03 / RN11)', () => {
    expect(encerramentoAntecipado('2026-11-29', turma)).toBe(true)
    expect(validarEncerramento({ data: '2026-11-29' }, turma, hoje)?.campo).toBe('motivo')
    expect(validarEncerramento({ data: '2026-11-29', motivo: '  ' }, turma, hoje)?.campo).toBe('motivo')
    expect(validarEncerramento({ data: '2026-11-29', motivo: 'Educadora saiu' }, turma, hoje)).toBeNull()
  })

  it('encerramento na data prevista dispensa motivo (CA-RF22-01)', () => {
    expect(encerramentoAntecipado('2026-12-15', turma)).toBe(false)
    expect(validarEncerramento({ data: '2026-12-15' }, turma, '2026-12-15')).toBeNull()
  })

  it('a data não fica antes do início nem no futuro', () => {
    expect(validarEncerramento({ data: '2026-10-31', motivo: 'x' }, turma, hoje)?.campo).toBe('data')
    expect(validarEncerramento({ data: '2026-11-30', motivo: 'x' }, turma, hoje)?.campo).toBe('data')
  })

  it('traduz as recusas do banco', () => {
    expect(falhaDoBanco({ message: 'turma encerrada não recebe novos registros' })?.campo).toBe('turmaId')
    expect(falhaDoBanco({ message: 'new row violates check constraint "turma_encerramento_coerente"' })?.campo).toBe('motivo')
  })
})
