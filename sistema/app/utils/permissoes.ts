import { ehCoordenacao, type Perfil } from './perfis'

// Recorte da tabela 8.4 para os RFs implementados. Visitante não autentica.
export type Operacao
  = | 'cadastrar_usuario'
    | 'atribuir_perfil'
    | 'autenticar'
    | 'registrar_consentimento'
    | 'publicar_conteudo_institucional'
    | 'cadastrar_categoria'
    | 'cadastrar_doador'
    | 'registrar_recebimento'
    | 'registrar_saida_sintetica'
    | 'consultar_saldo'
    | 'cadastrar_familia'
    | 'atualizar_familia'
    | 'inativar_familia'
    | 'cadastrar_participante'
    | 'vincular_participante'
    | 'consultar_participante'
    | 'atualizar_participante'
    | 'inativar_participante'
    | 'cadastrar_turma'
    | 'cadastrar_atividade'
    | 'consultar_atividades'
    | 'atualizar_atividade'
    | 'cancelar_atividade'
    | 'atualizar_turma'
    | 'encerrar_turma'
    | 'gerar_relatorio'
    | 'consultar_sinalizados'
    | 'consultar_historico'
    | 'consultar_painel'
    | 'acompanhar_solicitacao_exclusao'
    | 'publicar_itens_necessarios'
    | 'inscrever_participante'
    | 'cancelar_inscricao'
    | 'registrar_lista_espera'
    | 'consultar_inscritos'
    | 'registrar_destinacao'
    | 'abrir_chamada'
    | 'registrar_frequencia'
    | 'justificar_falta'
    | 'corrigir_frequencia'
    | 'consultar_frequencia'

export function pode(operacao: Operacao, perfil: Perfil | null | undefined): boolean {
  if (!perfil) return false

  switch (operacao) {
    case 'autenticar':
    case 'registrar_consentimento':
    case 'cadastrar_doador':
    case 'registrar_recebimento':
    case 'consultar_saldo':
    case 'cadastrar_familia':
    case 'atualizar_familia':
    case 'cadastrar_participante':
    case 'vincular_participante':
    case 'consultar_participante':
    case 'atualizar_participante':
    case 'inscrever_participante':
    case 'cancelar_inscricao':
    case 'registrar_lista_espera':
    case 'consultar_inscritos':
    case 'registrar_destinacao':
    case 'abrir_chamada':
    case 'registrar_frequencia':
    case 'justificar_falta':
    case 'corrigir_frequencia':
    case 'consultar_frequencia':
      return true

    case 'cadastrar_usuario':
    case 'atribuir_perfil':
    case 'cadastrar_categoria':
    case 'registrar_saida_sintetica':
    case 'cadastrar_turma':
    case 'cadastrar_atividade':
    case 'consultar_atividades':
    case 'atualizar_atividade':
    case 'cancelar_atividade':
    case 'publicar_conteudo_institucional':
    case 'atualizar_turma':
    case 'encerrar_turma':
    case 'gerar_relatorio':
    case 'consultar_sinalizados':
    case 'consultar_historico':
    case 'consultar_painel':
    case 'acompanhar_solicitacao_exclusao':
    case 'publicar_itens_necessarios':
    case 'inativar_participante':
    case 'inativar_familia':
      return ehCoordenacao(perfil)
  }
}
