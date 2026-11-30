import { describe, expect, it } from 'vitest'
import {
  falhaDaSolicitacao,
  prazoDeResposta,
  proximasEtapas,
  situacaoDoPrazo,
  validarAviso,
  validarMudancaDeEtapa,
  validarRegistroSolicitacao,
} from '../app/utils/exclusao'
import { pode } from '../app/utils/permissoes'
import { statusAcessoDireto } from '../app/utils/servicos'

const HOJE = '2026-11-30'

describe('RF43 registro da solicitação', () => {
  it('só a Coordenação registra, acompanha e consulta, inclusive por acesso direto (CA-RF43-06)', () => {
    expect(pode('acompanhar_solicitacao_exclusao', 'coordenacao')).toBe(true)
    expect(pode('acompanhar_solicitacao_exclusao', 'voluntario')).toBe(false)
    expect(statusAcessoDireto('acompanhar_solicitacao_exclusao', 'voluntario')).toBe(403)
    expect(statusAcessoDireto('acompanhar_solicitacao_exclusao', null)).toBe(401)
  })

  it('exige titular cadastrado e data de recebimento (CA-RF43-01)', () => {
    expect(validarRegistroSolicitacao({ cadastroId: 'x', recebidaEm: HOJE }, HOJE)?.campo).toBe('tipo')
    expect(validarRegistroSolicitacao({ tipo: 'familia', recebidaEm: HOJE }, HOJE)?.campo).toBe('cadastroId')
    expect(validarRegistroSolicitacao({ tipo: 'familia', cadastroId: 'x' }, HOJE)?.campo).toBe('recebidaEm')
    expect(validarRegistroSolicitacao({ tipo: 'familia', cadastroId: 'x', recebidaEm: '2026-12-01' }, HOJE)?.campo).toBe('recebidaEm')
    expect(validarRegistroSolicitacao({ tipo: 'participante', cadastroId: 'x', recebidaEm: HOJE, motivo: 'Mudou de cidade' }, HOJE)).toBeNull()
  })
})

describe('RF43 etapas e resposta', () => {
  const recebida = { etapa: 'recebida' as const, etapaEm: '2026-11-20' }

  it('segue recebida, em análise e atendida ou negada (CA-RF43-02)', () => {
    expect(proximasEtapas('recebida')).toEqual(['em_analise', 'atendida', 'negada'])
    expect(proximasEtapas('em_analise')).toEqual(['atendida', 'negada'])
    expect(proximasEtapas('atendida')).toEqual([])
    expect(validarMudancaDeEtapa({ etapa: 'em_analise', data: '2026-11-21' }, recebida, HOJE)).toBeNull()
    expect(validarMudancaDeEtapa({ etapa: 'recebida', data: '2026-11-21' }, recebida, HOJE)?.campo).toBe('etapa')
    expect(validarMudancaDeEtapa({ etapa: 'atendida', data: '2026-11-21' }, { etapa: 'negada', etapaEm: '2026-11-21' }, HOJE)?.mensagem).toContain('já foi respondida')
  })

  it('não aceita data futura nem anterior à etapa anterior', () => {
    expect(validarMudancaDeEtapa({ etapa: 'em_analise', data: '2026-12-01' }, recebida, HOJE)?.campo).toBe('data')
    expect(validarMudancaDeEtapa({ etapa: 'em_analise', data: '2026-11-19' }, recebida, HOJE)?.campo).toBe('data')
  })

  it('recusa negativa sem justificativa (CA-RF43-03)', () => {
    expect(validarMudancaDeEtapa({ etapa: 'negada', data: HOJE }, recebida, HOJE)?.campo).toBe('justificativa')
    expect(validarMudancaDeEtapa({ etapa: 'negada', data: HOJE, justificativa: '  ' }, recebida, HOJE)?.campo).toBe('justificativa')
    expect(validarMudancaDeEtapa({ etapa: 'negada', data: HOJE, justificativa: 'Obrigação legal' }, recebida, HOJE)).toBeNull()
  })

  it('registra o aviso só depois da resposta e uma única vez (CA-RF43-04)', () => {
    expect(validarAviso(HOJE, { ...recebida, titularAvisadoEm: null }, HOJE)?.mensagem).toContain('antes do aviso')
    const atendida = { etapa: 'atendida' as const, etapaEm: '2026-11-25', titularAvisadoEm: null }
    expect(validarAviso('2026-11-24', atendida, HOJE)?.campo).toBe('data')
    expect(validarAviso('2026-11-26', atendida, HOJE)).toBeNull()
    expect(validarAviso('2026-11-26', { ...atendida, titularAvisadoEm: '2026-11-26' }, HOJE)?.mensagem).toContain('já foi registrado')
  })

  it('calcula o prazo de 15 dias a partir do recebimento (CA-RF43-04, RNF13)', () => {
    expect(prazoDeResposta('2026-11-20')).toBe('2026-12-05')
    expect(prazoDeResposta('2026-12-25')).toBe('2027-01-09')
    expect(situacaoDoPrazo({ recebidaEm: '2026-11-20', titularAvisadoEm: null }, HOJE)).toBe('no_prazo')
    expect(situacaoDoPrazo({ recebidaEm: '2026-11-10', titularAvisadoEm: null }, HOJE)).toBe('atrasada')
    expect(situacaoDoPrazo({ recebidaEm: '2026-11-10', titularAvisadoEm: '2026-11-25' }, HOJE)).toBe('avisado_no_prazo')
    expect(situacaoDoPrazo({ recebidaEm: '2026-11-10', titularAvisadoEm: '2026-11-26' }, HOJE)).toBe('avisado_fora_do_prazo')
  })

  it('traduz as recusas do banco para o campo certo', () => {
    expect(falhaDaSolicitacao('new row violates check constraint "solicitacao_negada_com_justificativa"')?.campo).toBe('justificativa')
    expect(falhaDaSolicitacao('o aviso ao titular já foi registrado')?.campo).toBe('data')
    expect(falhaDaSolicitacao('outra coisa')).toBeNull()
  })
})
