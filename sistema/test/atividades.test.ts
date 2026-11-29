import { describe, expect, it } from 'vitest'
import { validarAtividade } from '../app/utils/atividades'

const atividadeValida = {
  titulo: 'Oficina de artesanato',
  tipo: 'Oficina',
  data: '2026-12-10',
  horario: '14:00 às 16:00',
  local: 'Sede da associação',
  publico: 'Mães e crianças',
}

describe('RF03 cadastro de atividades na agenda', () => {
  it('aceita atividade com todos os campos preenchidos', () => {
    expect(validarAtividade(atividadeValida)).toBeNull()
  })

  it('recusa dados ausentes', () => {
    expect(validarAtividade(null)).not.toBeNull()
  })

  it('exige título', () => {
    expect(validarAtividade({ ...atividadeValida, titulo: ' ' })?.campo).toBe('titulo')
  })

  it('exige tipo', () => {
    expect(validarAtividade({ ...atividadeValida, tipo: '' })?.campo).toBe('tipo')
  })

  it('exige data válida', () => {
    expect(validarAtividade({ ...atividadeValida, data: '10/12/2026' })?.campo).toBe('data')
  })

  it('exige horário', () => {
    expect(validarAtividade({ ...atividadeValida, horario: '' })?.campo).toBe('horario')
  })

  it('exige local', () => {
    expect(validarAtividade({ ...atividadeValida, local: ' ' })?.campo).toBe('local')
  })

  it('exige público', () => {
    expect(validarAtividade({ ...atividadeValida, publico: '' })?.campo).toBe('publico')
  })
})
