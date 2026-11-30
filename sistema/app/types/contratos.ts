import type { Perfil } from '../utils/perfis'
import type { AutorizacaoImagemInformada, ConsentimentoInformado, PapelTitular } from '../utils/consentimentos'
import type { TipoDoador, UnidadeMedida } from '../utils/doacoes'
import type { DestinatarioTipo } from '../utils/destinacoes'

export type ErroApi = {
  statusMessage: string
  data?: { campo?: string, existentes?: DoadorResposta[] }
}

export type EntrarCorpo = {
  email: string
  senha: string
}

export type SessaoResposta = {
  usuario: { id: string, email: string | undefined }
  perfil: Perfil | null
}

export type ConsentimentoResposta = {
  titularId: string
  nome: string
  papel: PapelTitular
  consentimentos: Array<{
    finalidade: ConsentimentoInformado['finalidade']
    concedido: boolean
    registradoEm: string
  }>
  imagem: {
    autorizado: boolean
    meios: AutorizacaoImagemInformada['meios']
    revogacao: boolean
    registradoEm: string
  } | null
}

export type CadastrarUsuarioCorpo = {
  nome: string
  email: string
  senha: string
  perfil: Perfil
}

export type UsuarioResposta = {
  id: string
  nome: string
  email: string | null
  perfil: Perfil
  criadoEm: string
}

export type AtribuirPerfilCorpo = {
  perfil: Perfil
}

export type RegistrarConsentimentosCorpo = {
  titular: { nome: string, papel: PapelTitular, familiaId?: string | null }
  consentimentos: ConsentimentoInformado[]
  imagem: AutorizacaoImagemInformada
}

export type CategoriaCorpo = {
  nome: string
  unidade: UnidadeMedida
}

export type CategoriaResposta = {
  id: string
  nome: string
  unidade: UnidadeMedida
}

export type DoadorCorpo = {
  nome: string
  tipo: TipoDoador
  telefone?: string | null
  email?: string | null
  forcar?: boolean
}

export type DoadorResposta = {
  id: string
  nome: string
  tipo: TipoDoador
  telefone: string | null
  email: string | null
}

export type RecebimentoCorpo = {
  categoriaId: string
  quantidade: number
  data: string
  doadorId: string
}

export type SaldoResposta = {
  categoriaId: string
  nome: string
  unidade: UnidadeMedida
  saldo: number
}

// Sprint 7: RF10 DestinaÃ§Ã£o
export type DestinacaoCorpo = {
  categoriaId: string
  quantidade: number
  data: string
  tipoDestinatario: DestinatarioTipo
  familiaId?: string | null
  turmaId?: string | null
}

// Sprint 7: RF14 FamÃ­lias
export type FamiliaCorpo = {
  nomeResponsavel: string
  telefone: string
  logradouro: string
  complemento?: string | null
  cidade: string
  numeroMoradores?: number | null
  observacoes?: string | null
  titularConsentimentoId?: string | null
  chaveEnvio?: string | null
}

export type FamiliaAtualizacaoCorpo = {
  nomeResponsavel: string
  telefone: string
  logradouro: string
  complemento?: string | null
  cidade: string
  numeroMoradores?: number | null
  observacoes?: string | null
}

export type FamiliaResposta = {
  id: string
  nomeResponsavel: string
  telefone: string
  logradouro: string
  complemento: string | null
  cidade: string
  numeroMoradores: number | null
  observacoes: string | null
  situacao: string
  dataCadastro: string
  titularConsentimentoId: string | null
}

// Sprint 7: RF16, RF18, RF19 Participantes
export type ParticipanteCorpo = {
  nome: string
  dataNascimento: string
  telefone?: string | null
  observacoes?: string | null
  titularConsentimentoId?: string | null
  chaveEnvio?: string | null
}

export type ParticipanteAtualizacaoCorpo = {
  nome: string
  dataNascimento: string
  telefone?: string | null
  observacoes?: string | null
}

export type InativacaoParticipanteResposta = {
  id: string
  situacao: 'inativo'
  inativadoEm: string
  turmasCanceladas: Array<{ id: string, atividade: string }>
  filasRetiradas: number
}

export type VinculoFamiliarCorpo = {
  familiaId: string
  responsavelLegal?: string | null
  motivoAusenciaResponsavel?: string | null
}

export type ParticipanteResposta = {
  id: string
  nome: string
  dataNascimento: string
  telefone: string | null
  observacoes: string | null
  situacao: string
  dataCadastro: string
  familiaId: string | null
  familia?: { id: string, nomeResponsavel: string } | null
  responsavelLegal: string | null
  motivoAusenciaResponsavel: string | null
  titularConsentimentoId: string | null
  turmas?: Array<{ id: string, atividade: string }>
}

// Sprint 7: RF20, RF23 Turmas e InscriÃ§Ãµes
export type TurmaCorpo = {
  atividade: string
  dataInicio: string
  dataTermino: string
  diasSemana: string[]
  horario: string
  vagas: number
}

export type TurmaAtualizacaoCorpo = Omit<TurmaCorpo, 'atividade'>

export type TurmaResposta = {
  id: string
  atividade: string
  dataInicio: string
  dataTermino: string
  diasSemana: string[]
  horario: string
  vagas: number
  totalInscritos: number
  aguardando: number
  encerradaEm: string | null
  motivoEncerramento: string | null
}

export type AtividadeCorpo = {
  titulo: string
  tipo: string
  data: string
  horario: string
  local: string
  publico: string
}

export type AtividadeAtualizacaoCorpo = AtividadeCorpo

export type AtividadePublicaResposta = {
  id: string
  titulo: string
  tipo: string
  data: string
  horario: string
  local: string
  publico: string
}
export type AtividadeResposta = {
  id: string
  titulo: string
  tipo: string
  data: string
  horario: string
  local: string
  publico: string
  criadoPor: string
  criadoEm: string
  canceladaEm: string | null
  canceladaPor: string | null
}

export type EncerramentoTurmaCorpo = {
  data: string
  motivo?: string | null
}

export type InscricaoCorpo = {
  participanteId: string
}

export type InscricaoResposta = {
  id: string
  turmaId: string
  participanteId: string
  dataInscricao: string
  situacao: string
  participante?: { id: string, nome: string }
}

export type CancelamentoCorpo = {
  motivo: string
  detalhe?: string | null
}

export type CancelamentoResposta = {
  id: string
  turmaId: string
  participanteId: string
  motivo: string
  detalhe: string | null
  canceladaEm: string
  aguardando: number
}

export type ListaEsperaCorpo = {
  participanteId: string
}

export type ListaEsperaResposta = {
  id: string
  turmaId: string
  participanteId: string
  posicao: number
  registradoEm: string
  participante?: { id: string, nome: string }
}

// Sprint 7: RF27, RF28, RF29, RF30, RF31 Chamadas e FrequÃªncias
export type AbrirChamadaCorpo = {
  turmaId: string
  dataEncontro: string
}

export type ChamadaResposta = {
  id: string
  turmaId: string
  dataEncontro: string
  abertaPor: string
  abertaEm: string
  turma?: { id: string, atividade: string }
  inscritos: Array<{
    participanteId: string
    nome: string
    presente: boolean | null
    justificada: boolean
    motivoJustificativa: string | null
    frequenciaId?: string | null
  }>
}

export type RegistrarFrequenciaCorpo = {
  registros: Array<{
    participanteId: string
    presente: boolean
  }>
}

export type JustificarFaltaCorpo = {
  motivo: string
}

export type CorrigirFrequenciaCorpo = {
  presente: boolean
  justificada?: boolean
  motivoJustificativa?: string | null
  motivoCorrecao?: string | null
}

export type FrequenciaHistoricoItemResposta = {
  frequenciaId: string
  chamadaId: string
  turmaId: string
  atividade: string
  dataEncontro: string
  presente: boolean
  justificada: boolean
  motivoCorrecao: string | null
  motivoJustificativa: string | null
  registradoEm: string
  atualizadoEm: string
}

export type RelatorioDoacoesRecebidas = {
  itens: Array<{
    id: string
    data: string
    categoriaId: string
    categoria: string
    unidade: string
    doadorId: string
    doador: string
    quantidade: number
  }>
  totais: Array<{ categoriaId: string, categoria: string, unidade: string, quantidade: number }>
}

export type RelatorioDoacoesDistribuidas = {
  itens: Array<{
    id: string
    data: string
    categoriaId: string
    categoria: string
    unidade: string
    destinoTipo: 'familia' | 'turma'
    destinoId: string
    destino: string
    quantidade: number
  }>
  totais: Array<{ categoriaId: string, categoria: string, unidade: string, quantidade: number }>
}

export type TipoHistorico = 'participante' | 'familia' | 'doador'

export type AlteracaoHistorico = {
  id: string
  origem: 'cadastro' | 'frequencia'
  campo: string
  valorAnterior: string | null
  valorNovo: string | null
  motivo: string | null
  contexto: string | null
  autor: string
  alteradoEm: string
}

export type RelatorioFrequenciaTurma = {
  turma: { id: string, atividade: string }
  encontros: Array<{ chamadaId: string, data: string }>
  participantes: Array<{
    id: string
    nome: string
    presencas: number
    faltas: number
    justificadas: number
    registros: Record<string, 'presente' | 'falta' | 'justificada'>
  }>
}

export type ParticipanteSinalizado = {
  participanteId: string
  nome: string
  turmaId: string
  atividade: string
  telefone: string | null
  faltasSeguidas: number
  ultimaFalta: string
}

export type ItemNecessarioCorpo = {
  categoriaId: string
  quantidade?: number | null
}

export type ItemNecessarioResposta = {
  id: string
  categoriaId: string
  categoria: string
  unidade: string
  quantidade: number | null
  publicadoEm: string
}

export type SolicitacaoExclusaoResposta = {
  id: string
  tipoTitular: 'familia' | 'participante' | null
  cadastroId: string | null
  titularNome: string
  motivo: string | null
  recebidaEm: string
  prazoResposta: string
  etapa: 'recebida' | 'em_analise' | 'atendida' | 'negada'
  etapaEm: string
  justificativaNegativa: string | null
  titularAvisadoEm: string | null
  etapas: Array<{ etapa: 'recebida' | 'em_analise' | 'atendida' | 'negada', data: string, justificativa: string | null }>
}

export type RelatorioFamiliasAtendidas = {
  criterio: string
  familias: Array<{
    familiaId: string
    nome: string
    telefone: string
    situacao: string
    doacoes: number
    presencas: number
    primeiroAtendimento: string
    ultimoAtendimento: string
  }>
}

export type PainelIndicadores = {
  inicio: string
  fim: string
  criterio: string
  familiasAtendidas: number
  atendimentos: number
  participantesAtivos: number
  itensRecebidos: Array<{ categoriaId: string, categoria: string, unidade: string, quantidade: number }>
  itensDistribuidos: Array<{ categoriaId: string, categoria: string, unidade: string, quantidade: number }>
  sinalizados: ParticipanteSinalizado[]
}
