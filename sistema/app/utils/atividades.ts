import { dataIsoValida, type FalhaValidacao } from './familias'

export type AtividadeEntrada = {
  titulo?: string
  tipo?: string
  data?: string
  horario?: string
  local?: string
  publico?: string
}

export function validarAtividade(
  entrada: AtividadeEntrada | null | undefined,
): FalhaValidacao | null {
  if (!entrada || typeof entrada !== 'object') {
    return { campo: 'titulo', mensagem: 'Informe os dados da atividade.' }
  }

  if (!entrada.titulo?.trim()) {
    return { campo: 'titulo', mensagem: 'Informe o título da atividade.' }
  }

  if (!entrada.tipo?.trim()) {
    return { campo: 'tipo', mensagem: 'Informe o tipo da atividade.' }
  }

  if (!dataIsoValida(entrada.data)) {
    return {
      campo: 'data',
      mensagem: 'Informe uma data válida no formato AAAA-MM-DD.',
    }
  }

  if (!entrada.horario?.trim()) {
    return { campo: 'horario', mensagem: 'Informe o horário da atividade.' }
  }

  if (!entrada.local?.trim()) {
    return { campo: 'local', mensagem: 'Informe o local da atividade.' }
  }

  if (!entrada.publico?.trim()) {
    return { campo: 'publico', mensagem: 'Informe o público da atividade.' }
  }

  return null
}
