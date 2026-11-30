import { pode, type Operacao } from './permissoes'
import type { Perfil } from './perfis'

export type ContratoServico = {
  metodo: 'GET' | 'POST' | 'PATCH'
  caminho: string
  operacao: Operacao
}

export const CONTRATOS_SERVICO: ContratoServico[] = [
  { metodo: 'GET', caminho: '/api/acesso/usuarios', operacao: 'cadastrar_usuario' },
  { metodo: 'POST', caminho: '/api/acesso/usuarios', operacao: 'cadastrar_usuario' },
  { metodo: 'PATCH', caminho: '/api/acesso/usuarios/:id', operacao: 'atribuir_perfil' },
  { metodo: 'GET', caminho: '/api/consentimentos', operacao: 'registrar_consentimento' },
  { metodo: 'POST', caminho: '/api/consentimentos', operacao: 'registrar_consentimento' },
  { metodo: 'POST', caminho: '/api/consentimentos/:id/revogar-imagem', operacao: 'registrar_consentimento' },
  { metodo: 'PATCH', caminho: '/api/conteudo-institucional', operacao: 'publicar_conteudo_institucional' },
  { metodo: 'GET', caminho: '/api/categorias', operacao: 'consultar_saldo' },
  { metodo: 'POST', caminho: '/api/categorias', operacao: 'cadastrar_categoria' },
  { metodo: 'GET', caminho: '/api/doadores', operacao: 'cadastrar_doador' },
  { metodo: 'POST', caminho: '/api/doadores', operacao: 'cadastrar_doador' },
  { metodo: 'PATCH', caminho: '/api/doadores/:id', operacao: 'cadastrar_doador' },
  { metodo: 'GET', caminho: '/api/doadores/:id/alteracoes', operacao: 'cadastrar_doador' },
  { metodo: 'POST', caminho: '/api/doacoes/recebimentos', operacao: 'registrar_recebimento' },
  { metodo: 'POST', caminho: '/api/doacoes/saidas-sinteticas', operacao: 'registrar_saida_sintetica' },
  { metodo: 'GET', caminho: '/api/doacoes/saldos', operacao: 'consultar_saldo' },
  { metodo: 'GET', caminho: '/api/familias', operacao: 'consultar_participante' },
  { metodo: 'POST', caminho: '/api/familias', operacao: 'cadastrar_familia' },
  { metodo: 'PATCH', caminho: '/api/familias/:id', operacao: 'atualizar_familia' },
  { metodo: 'POST', caminho: '/api/familias/:id/inativar', operacao: 'inativar_familia' },
  { metodo: 'GET', caminho: '/api/participantes', operacao: 'consultar_participante' },
  { metodo: 'POST', caminho: '/api/participantes', operacao: 'cadastrar_participante' },
  { metodo: 'PATCH', caminho: '/api/participantes/:id', operacao: 'atualizar_participante' },
  { metodo: 'POST', caminho: '/api/participantes/:id/inativar', operacao: 'inativar_participante' },
  { metodo: 'POST', caminho: '/api/participantes/:id/vinculo-familiar', operacao: 'vincular_participante' },
  { metodo: 'GET', caminho: '/api/turmas', operacao: 'consultar_participante' },
  { metodo: 'POST', caminho: '/api/turmas', operacao: 'cadastrar_turma' },
  { metodo: 'PATCH', caminho: '/api/turmas/:id', operacao: 'atualizar_turma' },
  { metodo: 'POST', caminho: '/api/turmas/:id/encerrar', operacao: 'encerrar_turma' },
  { metodo: 'POST', caminho: '/api/atividades', operacao: 'cadastrar_atividade' },
  { metodo: 'GET', caminho: '/api/atividades', operacao: 'consultar_atividades' },
  { metodo: 'PATCH', caminho: '/api/atividades/:id', operacao: 'atualizar_atividade' },
  { metodo: 'POST', caminho: '/api/atividades/:id/cancelar', operacao: 'cancelar_atividade' },
  { metodo: 'GET', caminho: '/api/relatorios/doacoes-recebidas', operacao: 'gerar_relatorio' },
  { metodo: 'GET', caminho: '/api/relatorios/frequencia-turma', operacao: 'gerar_relatorio' },
  { metodo: 'GET', caminho: '/api/relatorios/doacoes-distribuidas', operacao: 'gerar_relatorio' },
  { metodo: 'GET', caminho: '/api/relatorios/sinalizados', operacao: 'consultar_sinalizados' },
  { metodo: 'GET', caminho: '/api/relatorios/familias-atendidas', operacao: 'gerar_relatorio' },
  { metodo: 'GET', caminho: '/api/relatorios/painel', operacao: 'consultar_painel' },
  { metodo: 'GET', caminho: '/api/historico/:tipo/:id', operacao: 'consultar_historico' },
  { metodo: 'GET', caminho: '/api/solicitacoes-exclusao', operacao: 'acompanhar_solicitacao_exclusao' },
  { metodo: 'POST', caminho: '/api/solicitacoes-exclusao', operacao: 'acompanhar_solicitacao_exclusao' },
  { metodo: 'POST', caminho: '/api/solicitacoes-exclusao/:id/etapa', operacao: 'acompanhar_solicitacao_exclusao' },
  { metodo: 'POST', caminho: '/api/solicitacoes-exclusao/:id/aviso', operacao: 'acompanhar_solicitacao_exclusao' },
  { metodo: 'POST', caminho: '/api/itens-necessarios', operacao: 'publicar_itens_necessarios' },
  { metodo: 'POST', caminho: '/api/itens-necessarios/:id/remover', operacao: 'publicar_itens_necessarios' },
  { metodo: 'GET', caminho: '/api/turmas/:id/inscricoes', operacao: 'consultar_inscritos' },
  { metodo: 'POST', caminho: '/api/turmas/:id/inscricoes', operacao: 'inscrever_participante' },
  { metodo: 'POST', caminho: '/api/inscricoes/:id/cancelar', operacao: 'cancelar_inscricao' },
  { metodo: 'GET', caminho: '/api/turmas/:id/lista-espera', operacao: 'consultar_inscritos' },
  { metodo: 'POST', caminho: '/api/turmas/:id/lista-espera', operacao: 'registrar_lista_espera' },
  { metodo: 'POST', caminho: '/api/lista-espera/:id/retirar', operacao: 'registrar_lista_espera' },
  { metodo: 'POST', caminho: '/api/doacoes/destinacoes', operacao: 'registrar_destinacao' },
  { metodo: 'POST', caminho: '/api/chamadas', operacao: 'abrir_chamada' },
  { metodo: 'GET', caminho: '/api/chamadas/:id', operacao: 'abrir_chamada' },
  { metodo: 'POST', caminho: '/api/chamadas/:id/frequencias', operacao: 'registrar_frequencia' },
  { metodo: 'POST', caminho: '/api/frequencias/:id/justificar', operacao: 'justificar_falta' },
  { metodo: 'PATCH', caminho: '/api/frequencias/:id', operacao: 'corrigir_frequencia' },
  { metodo: 'GET', caminho: '/api/frequencias/participante/:id', operacao: 'consultar_frequencia' },
]

export function statusAcessoDireto(operacao: Operacao, perfil: Perfil | null): 200 | 401 | 403 {
  if (!perfil) return 401
  return pode(operacao, perfil) ? 200 : 403
}
