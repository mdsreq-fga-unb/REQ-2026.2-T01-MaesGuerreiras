import type { TipoHistorico } from '~/types/contratos'

export const TIPOS_HISTORICO: Record<TipoHistorico, string> = {
  participante: 'Participante',
  familia: 'Família',
  doador: 'Doador',
}

export function tipoHistoricoValido(valor: unknown): valor is TipoHistorico {
  return typeof valor === 'string' && Object.hasOwn(TIPOS_HISTORICO, valor)
}

const ROTULOS_CAMPO: Record<string, string> = {
  nome: 'Nome',
  nome_responsavel: 'Nome do responsável',
  data_nascimento: 'Data de nascimento',
  telefone: 'Telefone',
  email: 'E-mail',
  tipo: 'Tipo',
  logradouro: 'Endereço',
  complemento: 'Complemento',
  cidade: 'Cidade',
  numero_moradores: 'Número de moradores',
  observacoes: 'Observações',
  situacao: 'Situação',
  familia_id: 'Família',
  responsavel_legal: 'Responsável legal',
  motivo_ausencia_responsavel: 'Motivo da ausência do responsável',
  titular_consentimento_id: 'Titular do consentimento',
  presente: 'Presença',
  justificada: 'Falta justificada',
  motivo_justificativa: 'Motivo da justificativa',
}

export function rotuloCampo(campo: string): string {
  return ROTULOS_CAMPO[campo] ?? campo
}

export function formatarValorHistorico(campo: string, valor: string | null): string {
  if (valor === null || valor === '') return '—'
  if (campo === 'presente') return valor === 'true' ? 'Presente' : 'Falta'
  if (campo === 'justificada') return valor === 'true' ? 'Sim' : 'Não'
  if (campo === 'data_nascimento' && /^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    const [ano, mes, dia] = valor.split('-')
    return `${dia}/${mes}/${ano}`
  }
  if (campo === 'tipo') return valor === 'organizacao' ? 'Organização' : valor === 'pessoa' ? 'Pessoa' : valor
  if (campo === 'situacao') return valor.charAt(0).toUpperCase() + valor.slice(1)
  return valor
}
