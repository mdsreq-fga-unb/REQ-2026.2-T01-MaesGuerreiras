import type {
  ParticipanteSinalizado,
  RelatorioFamiliasAtendidas,
  RelatorioDoacoesDistribuidas,
  RelatorioDoacoesRecebidas,
  RelatorioFrequenciaTurma,
} from '~/types/contratos'
import type { UnidadeMedida } from './doacoes'
import { abreviarUnidade, formatarData } from './formato'

export type FiltroAplicado = { rotulo: string, valor: string }

export type TabelaExportacao = {
  titulo: string
  filtros: FiltroAplicado[]
  colunas: string[]
  linhas: string[][]
}

const SEPARADOR = ';'
const BOM = String.fromCharCode(0xFEFF)

function numeroCsv(valor: number): string {
  return String(Math.round(valor * 1000) / 1000).replace('.', ',')
}

export function celulaCsv(valor: string): string {
  const seguro = /^[=+\-@\t\r]/.test(valor) ? `'${valor}` : valor
  return /[;"\n\r]/.test(seguro) ? `"${seguro.replaceAll('"', '""')}"` : seguro
}

export function gerarCsv(tabela: TabelaExportacao): string {
  const linhas = [tabela.colunas, ...tabela.linhas].map(l => l.map(celulaCsv).join(SEPARADOR))
  return `${BOM}${linhas.join('\r\n')}\r\n`
}

export function nomeArquivo(titulo: string, extensao: 'csv' | 'pdf', hoje: string): string {
  const base = titulo
    .normalize('NFD')
    .replace(/[\u0300-\u036F]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${base}-${hoje}.${extensao}`
}

export function descreverPeriodo(inicio: string, fim: string): string {
  if (inicio && fim) return inicio === fim ? formatarData(inicio) : `${formatarData(inicio)} a ${formatarData(fim)}`
  if (inicio) return `a partir de ${formatarData(inicio)}`
  if (fim) return `até ${formatarData(fim)}`
  return 'Todo o período'
}

function unidade(valor: string): string {
  return abreviarUnidade(valor as UnidadeMedida)
}

export function tabelaDoacoesRecebidas(relatorio: RelatorioDoacoesRecebidas, filtros: FiltroAplicado[]): TabelaExportacao {
  return {
    titulo: 'Doações recebidas',
    filtros,
    colunas: ['Data', 'Categoria', 'Doador', 'Quantidade', 'Unidade'],
    linhas: relatorio.itens.map(i => [formatarData(i.data), i.categoria, i.doador, numeroCsv(i.quantidade), unidade(i.unidade)]),
  }
}

export function tabelaDoacoesDistribuidas(relatorio: RelatorioDoacoesDistribuidas, filtros: FiltroAplicado[]): TabelaExportacao {
  return {
    titulo: 'Doações distribuídas',
    filtros,
    colunas: ['Data', 'Categoria', 'Destino', 'Destinatário', 'Quantidade', 'Unidade'],
    linhas: relatorio.itens.map(i => [
      formatarData(i.data),
      i.categoria,
      i.destinoTipo === 'familia' ? 'Família' : 'Turma',
      i.destino,
      numeroCsv(i.quantidade),
      unidade(i.unidade),
    ]),
  }
}

const ROTULOS_REGISTRO = { presente: 'P', falta: 'F', justificada: 'FJ' } as const

export function tabelaFrequencia(relatorio: RelatorioFrequenciaTurma, filtros: FiltroAplicado[]): TabelaExportacao {
  return {
    titulo: `Frequência da turma ${relatorio.turma.atividade}`,
    filtros,
    colunas: ['Participante', ...relatorio.encontros.map(e => formatarData(e.data)), 'Presenças', 'Faltas', 'Justificadas'],
    linhas: relatorio.participantes.map(p => [
      p.nome,
      ...relatorio.encontros.map(e => (p.registros[e.chamadaId] ? ROTULOS_REGISTRO[p.registros[e.chamadaId]!] : '—')),
      String(p.presencas),
      String(p.faltas),
      String(p.justificadas),
    ]),
  }
}

export function tabelaSinalizados(sinalizados: ParticipanteSinalizado[], filtros: FiltroAplicado[]): TabelaExportacao {
  return {
    titulo: 'Participantes sinalizados',
    filtros,
    colunas: ['Participante', 'Turma', 'Telefone da família', 'Faltas seguidas', 'Última falta'],
    linhas: sinalizados.map(s => [s.nome, s.atividade, s.telefone ?? 'Sem telefone', String(s.faltasSeguidas), formatarData(s.ultimaFalta)]),
  }
}

export function tabelaFamiliasAtendidas(relatorio: RelatorioFamiliasAtendidas, filtros: FiltroAplicado[]): TabelaExportacao {
  return {
    titulo: 'Famílias atendidas',
    filtros,
    colunas: ['Responsável', 'Telefone', 'Situação', 'Doações recebidas', 'Presenças', 'Primeiro atendimento', 'Último atendimento'],
    linhas: relatorio.familias.map(f => [
      f.nome,
      f.telefone,
      f.situacao === 'inativa' ? 'Inativa' : 'Ativa',
      String(f.doacoes),
      String(f.presencas),
      formatarData(f.primeiroAtendimento),
      formatarData(f.ultimoAtendimento),
    ]),
  }
}
