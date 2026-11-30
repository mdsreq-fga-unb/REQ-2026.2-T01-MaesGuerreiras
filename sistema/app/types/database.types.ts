// Tipos do banco para Sprint 6 e Sprint 7.
export type Json
  = | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
  public: {
    Tables: {
      autorizacoes_imagem: {
        Row: {
          autorizado: boolean
          id: string
          meios: Database['public']['Enums']['meio_divulgacao'][]
          registrado_em: string
          registrado_por: string
          revogacao: boolean
          titular_id: string
        }
        Insert: {
          autorizado: boolean
          id?: string
          meios?: Database['public']['Enums']['meio_divulgacao'][]
          registrado_em?: string
          registrado_por: string
          revogacao?: boolean
          titular_id: string
        }
        Update: {
          autorizado?: boolean
          id?: string
          meios?: Database['public']['Enums']['meio_divulgacao'][]
          registrado_em?: string
          registrado_por?: string
          revogacao?: boolean
          titular_id?: string
        }
        Relationships: []
      }
      atividades: {
        Row: {
          criado_em: string
          criado_por: string
          cancelada_em: string | null
          cancelada_por: string | null
          data: string
          horario: string
          id: string
          local: string
          publico: string
          tipo: string
          titulo: string
        }
        Insert: {
          criado_em?: string
          criado_por: string
          cancelada_em?: string | null
          cancelada_por?: string | null
          data: string
          horario: string
          id?: string
          local: string
          publico: string
          tipo: string
          titulo: string
        }
        Update: {
          criado_em?: string
          criado_por?: string
          cancelada_em?: string | null
          cancelada_por?: string | null
          data?: string
          horario?: string
          id?: string
          local?: string
          publico?: string
          tipo?: string
          titulo?: string
        }
        Relationships: []
      }
      categorias_item: {
        Row: {
          criado_em: string
          criado_por: string
          id: string
          nome: string
          unidade: Database['public']['Enums']['unidade_medida']
        }
        Insert: {
          criado_em?: string
          criado_por: string
          id?: string
          nome: string
          unidade: Database['public']['Enums']['unidade_medida']
        }
        Update: {
          criado_em?: string
          criado_por?: string
          id?: string
          nome?: string
          unidade?: Database['public']['Enums']['unidade_medida']
        }
        Relationships: []
      }
      consentimentos: {
        Row: {
          concedido: boolean
          finalidade: Database['public']['Enums']['finalidade_consentimento']
          id: string
          registrado_em: string
          registrado_por: string
          titular_id: string
        }
        Insert: {
          concedido: boolean
          finalidade: Database['public']['Enums']['finalidade_consentimento']
          id?: string
          registrado_em?: string
          registrado_por: string
          titular_id: string
        }
        Update: {
          concedido?: boolean
          finalidade?: Database['public']['Enums']['finalidade_consentimento']
          id?: string
          registrado_em?: string
          registrado_por?: string
          titular_id?: string
        }
        Relationships: []
      }
      conteudo_institucional: {
        Row: {
          atualizado_em: string
          atualizado_por: string
          contatos: Json
          endereco: string
          historico: string
          id: string
          missao: string
        }
        Insert: {
          atualizado_em?: string
          atualizado_por: string
          contatos?: Json
          endereco: string
          historico: string
          id?: string
          missao: string
        }
        Update: {
          atualizado_em?: string
          atualizado_por?: string
          contatos?: Json
          endereco?: string
          historico?: string
          id?: string
          missao?: string
        }
        Relationships: []
      }
      controle_acesso: {
        Row: {
          bloqueado_ate: string | null
          email: string
          tentativas_falhas: number
        }
        Insert: {
          bloqueado_ate?: string | null
          email: string
          tentativas_falhas?: number
        }
        Update: {
          bloqueado_ate?: string | null
          email?: string
          tentativas_falhas?: number
        }
        Relationships: []
      }
      doadores: {
        Row: {
          atualizado_em: string
          criado_em: string
          criado_por: string
          email: string | null
          id: string
          nome: string
          telefone: string | null
          tipo: Database['public']['Enums']['tipo_doador']
        }
        Insert: {
          atualizado_em?: string
          criado_em?: string
          criado_por: string
          email?: string | null
          id?: string
          nome: string
          telefone?: string | null
          tipo: Database['public']['Enums']['tipo_doador']
        }
        Update: {
          atualizado_em?: string
          criado_em?: string
          criado_por?: string
          email?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          tipo?: Database['public']['Enums']['tipo_doador']
        }
        Relationships: []
      }
      doadores_alteracoes: {
        Row: {
          alterado_em: string
          autor_id: string
          campo: string
          doador_id: string
          id: string
          valor_anterior: string | null
          valor_novo: string | null
        }
        Insert: {
          alterado_em?: string
          autor_id: string
          campo: string
          doador_id: string
          id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          alterado_em?: string
          autor_id?: string
          campo?: string
          doador_id?: string
          id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
      movimentacoes_estoque: {
        Row: {
          categoria_id: string
          criado_em: string
          data: string
          destino_sintetico: string | null
          doador_id: string | null
          familia_id: string | null
          id: string
          quantidade: number
          registrado_por: string
          tipo: Database['public']['Enums']['tipo_movimentacao']
          turma_id: string | null
        }
        Insert: {
          categoria_id: string
          criado_em?: string
          data: string
          destino_sintetico?: string | null
          doador_id?: string | null
          familia_id?: string | null
          id?: string
          quantidade: number
          registrado_por: string
          tipo: Database['public']['Enums']['tipo_movimentacao']
          turma_id?: string | null
        }
        Update: {
          categoria_id?: string
          criado_em?: string
          data?: string
          destino_sintetico?: string | null
          doador_id?: string | null
          familia_id?: string | null
          id?: string
          quantidade?: number
          registrado_por?: string
          tipo?: Database['public']['Enums']['tipo_movimentacao']
          turma_id?: string | null
        }
        Relationships: []
      }
      perfis: {
        Row: {
          criado_em: string
          id: string
          nome: string
          perfil: Database['public']['Enums']['perfil_acesso']
        }
        Insert: {
          criado_em?: string
          id: string
          nome: string
          perfil?: Database['public']['Enums']['perfil_acesso']
        }
        Update: {
          criado_em?: string
          id?: string
          nome?: string
          perfil?: Database['public']['Enums']['perfil_acesso']
        }
        Relationships: []
      }
      solicitacoes_exclusao: {
        Row: {
          atualizada_em: string
          etapa: string
          etapa_em: string
          familia_id: string | null
          id: string
          justificativa_negativa: string | null
          motivo: string | null
          participante_id: string | null
          recebida_em: string
          registrada_em: string
          registrada_por: string
          titular_avisado_em: string | null
          titular_nome: string
        }
        Insert: {
          atualizada_em?: string
          etapa?: string
          etapa_em?: string
          familia_id?: string | null
          id?: string
          justificativa_negativa?: string | null
          motivo?: string | null
          participante_id?: string | null
          recebida_em: string
          registrada_em?: string
          registrada_por: string
          titular_avisado_em?: string | null
          titular_nome?: string
        }
        Update: {
          atualizada_em?: string
          etapa?: string
          etapa_em?: string
          familia_id?: string | null
          id?: string
          justificativa_negativa?: string | null
          motivo?: string | null
          participante_id?: string | null
          recebida_em?: string
          registrada_em?: string
          registrada_por?: string
          titular_avisado_em?: string | null
          titular_nome?: string
        }
        Relationships: []
      }
      solicitacoes_exclusao_etapas: {
        Row: {
          data: string
          etapa: string
          id: string
          justificativa: string | null
          registrada_em: string
          registrada_por: string
          solicitacao_id: string
        }
        Insert: {
          data: string
          etapa: string
          id?: string
          justificativa?: string | null
          registrada_em?: string
          registrada_por: string
          solicitacao_id: string
        }
        Update: {
          data?: string
          etapa?: string
          id?: string
          justificativa?: string | null
          registrada_em?: string
          registrada_por?: string
          solicitacao_id?: string
        }
        Relationships: []
      }
      titulares_consentimento: {
        Row: {
          criado_em: string
          criado_por: string
          familia_id: string | null
          id: string
          nome: string
          papel: Database['public']['Enums']['papel_titular']
        }
        Insert: {
          criado_em?: string
          criado_por: string
          familia_id?: string | null
          id?: string
          nome: string
          papel: Database['public']['Enums']['papel_titular']
        }
        Update: {
          criado_em?: string
          criado_por?: string
          familia_id?: string | null
          id?: string
          nome?: string
          papel?: Database['public']['Enums']['papel_titular']
        }
        Relationships: []
      }
      // Sprint 7
      familias: {
        Row: {
          atualizado_em: string
          chave_envio: string | null
          cidade: string
          complemento: string | null
          criado_em: string
          criado_por: string
          data_cadastro: string
          id: string
          inativada_em: string | null
          inativada_por: string | null
          logradouro: string
          nome_responsavel: string
          numero_moradores: number | null
          observacoes: string | null
          situacao: string
          telefone: string
          titular_consentimento_id: string | null
        }
        Insert: {
          atualizado_em?: string
          chave_envio?: string | null
          cidade: string
          complemento?: string | null
          criado_em?: string
          criado_por: string
          data_cadastro?: string
          id?: string
          inativada_em?: string | null
          inativada_por?: string | null
          logradouro: string
          nome_responsavel: string
          numero_moradores?: number | null
          observacoes?: string | null
          situacao?: string
          telefone: string
          titular_consentimento_id?: string | null
        }
        Update: {
          atualizado_em?: string
          chave_envio?: string | null
          cidade?: string
          complemento?: string | null
          criado_em?: string
          criado_por?: string
          data_cadastro?: string
          id?: string
          inativada_em?: string | null
          inativada_por?: string | null
          logradouro?: string
          nome_responsavel?: string
          numero_moradores?: number | null
          observacoes?: string | null
          situacao?: string
          telefone?: string
          titular_consentimento_id?: string | null
        }
        Relationships: []
      }
      familias_alteracoes: {
        Row: {
          alterado_em: string
          autor_id: string
          campo: string
          familia_id: string
          id: string
          valor_anterior: string | null
          valor_novo: string | null
        }
        Insert: {
          alterado_em?: string
          autor_id: string
          campo: string
          familia_id: string
          id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          alterado_em?: string
          autor_id?: string
          campo?: string
          familia_id?: string
          id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
      participantes: {
        Row: {
          atualizado_em: string
          chave_envio: string | null
          criado_em: string
          criado_por: string
          data_cadastro: string
          data_nascimento: string
          familia_id: string | null
          id: string
          inativado_em: string | null
          inativado_por: string | null
          motivo_ausencia_responsavel: string | null
          nome: string
          observacoes: string | null
          responsavel_legal: string | null
          situacao: string
          telefone: string | null
          titular_consentimento_id: string | null
        }
        Insert: {
          atualizado_em?: string
          chave_envio?: string | null
          criado_em?: string
          criado_por: string
          data_cadastro?: string
          data_nascimento: string
          familia_id?: string | null
          id?: string
          inativado_em?: string | null
          inativado_por?: string | null
          motivo_ausencia_responsavel?: string | null
          nome: string
          observacoes?: string | null
          responsavel_legal?: string | null
          situacao?: string
          telefone?: string | null
          titular_consentimento_id?: string | null
        }
        Update: {
          atualizado_em?: string
          chave_envio?: string | null
          criado_em?: string
          criado_por?: string
          data_cadastro?: string
          data_nascimento?: string
          familia_id?: string | null
          id?: string
          inativado_em?: string | null
          inativado_por?: string | null
          motivo_ausencia_responsavel?: string | null
          nome?: string
          observacoes?: string | null
          responsavel_legal?: string | null
          situacao?: string
          telefone?: string | null
          titular_consentimento_id?: string | null
        }
        Relationships: []
      }
      participantes_alteracoes: {
        Row: {
          alterado_em: string
          autor_id: string
          campo: string
          id: string
          participante_id: string
          valor_anterior: string | null
          valor_novo: string | null
        }
        Insert: {
          alterado_em?: string
          autor_id: string
          campo: string
          id?: string
          participante_id: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          alterado_em?: string
          autor_id?: string
          campo?: string
          id?: string
          participante_id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
      turmas: {
        Row: {
          atividade: string
          atualizado_em: string
          criado_em: string
          criado_por: string
          data_inicio: string
          data_termino: string
          dias_semana: string[]
          encerrada_em: string | null
          encerrada_por: string | null
          encerramento_registrado_em: string | null
          horario: string
          id: string
          motivo_encerramento: string | null
          vagas: number
        }
        Insert: {
          atividade: string
          atualizado_em?: string
          criado_em?: string
          criado_por: string
          data_inicio: string
          data_termino: string
          dias_semana?: string[]
          encerrada_em?: string | null
          encerrada_por?: string | null
          encerramento_registrado_em?: string | null
          horario: string
          id?: string
          motivo_encerramento?: string | null
          vagas: number
        }
        Update: {
          atividade?: string
          atualizado_em?: string
          criado_em?: string
          criado_por?: string
          data_inicio?: string
          data_termino?: string
          dias_semana?: string[]
          encerrada_em?: string | null
          encerrada_por?: string | null
          encerramento_registrado_em?: string | null
          horario?: string
          id?: string
          motivo_encerramento?: string | null
          vagas?: number
        }
        Relationships: []
      }
      inscricoes: {
        Row: {
          cancelada_em: string | null
          cancelada_por: string | null
          criado_em: string
          criado_por: string
          data_inscricao: string
          id: string
          motivo_cancelamento: string | null
          motivo_detalhe: string | null
          participante_id: string
          situacao: string
          turma_id: string
        }
        Insert: {
          cancelada_em?: string | null
          cancelada_por?: string | null
          criado_em?: string
          criado_por: string
          data_inscricao?: string
          id?: string
          motivo_cancelamento?: string | null
          motivo_detalhe?: string | null
          participante_id: string
          situacao?: string
          turma_id: string
        }
        Update: {
          cancelada_em?: string | null
          cancelada_por?: string | null
          criado_em?: string
          criado_por?: string
          data_inscricao?: string
          id?: string
          motivo_cancelamento?: string | null
          motivo_detalhe?: string | null
          participante_id?: string
          situacao?: string
          turma_id?: string
        }
        Relationships: []
      }
      itens_necessarios: {
        Row: {
          categoria_id: string
          id: string
          publicado_em: string
          publicado_por: string
          quantidade: number | null
          removido_em: string | null
          removido_por: string | null
        }
        Insert: {
          categoria_id: string
          id?: string
          publicado_em?: string
          publicado_por: string
          quantidade?: number | null
          removido_em?: string | null
          removido_por?: string | null
        }
        Update: {
          categoria_id?: string
          id?: string
          publicado_em?: string
          publicado_por?: string
          quantidade?: number | null
          removido_em?: string | null
          removido_por?: string | null
        }
        Relationships: []
      }
      lista_espera: {
        Row: {
          encerrado_em: string | null
          encerrado_por: string | null
          id: string
          ordem: number
          participante_id: string
          registrado_em: string
          registrado_por: string
          situacao: string
          turma_id: string
        }
        Insert: {
          encerrado_em?: string | null
          encerrado_por?: string | null
          id?: string
          participante_id: string
          registrado_em?: string
          registrado_por: string
          situacao?: string
          turma_id: string
        }
        Update: {
          encerrado_em?: string | null
          encerrado_por?: string | null
          id?: string
          participante_id?: string
          registrado_em?: string
          registrado_por?: string
          situacao?: string
          turma_id?: string
        }
        Relationships: []
      }
      chamadas: {
        Row: {
          aberta_em: string
          aberta_por: string
          data_encontro: string
          id: string
          turma_id: string
        }
        Insert: {
          aberta_em?: string
          aberta_por: string
          data_encontro: string
          id?: string
          turma_id: string
        }
        Update: {
          aberta_em?: string
          aberta_por?: string
          data_encontro?: string
          id?: string
          turma_id?: string
        }
        Relationships: []
      }
      frequencias: {
        Row: {
          atualizado_em: string
          chamada_id: string
          id: string
          justificada: boolean
          motivo_justificativa: string | null
          participante_id: string
          presente: boolean
          registrado_em: string
          registrado_por: string
        }
        Insert: {
          atualizado_em?: string
          chamada_id: string
          id?: string
          justificada?: boolean
          motivo_justificativa?: string | null
          participante_id: string
          presente: boolean
          registrado_em?: string
          registrado_por: string
        }
        Update: {
          atualizado_em?: string
          chamada_id?: string
          id?: string
          justificada?: boolean
          motivo_justificativa?: string | null
          participante_id?: string
          presente?: boolean
          registrado_em?: string
          registrado_por?: string
        }
        Relationships: []
      }
      frequencias_alteracoes: {
        Row: {
          alterado_em: string
          autor_id: string
          campo: string
          frequencia_id: string
          id: string
          motivo: string | null
          valor_anterior: string | null
          valor_novo: string | null
        }
        Insert: {
          alterado_em?: string
          autor_id: string
          campo: string
          frequencia_id: string
          id?: string
          motivo?: string | null
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          alterado_em?: string
          autor_id?: string
          campo?: string
          frequencia_id?: string
          id?: string
          motivo?: string | null
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      saldos_categoria: {
        Row: {
          categoria_id: string | null
          nome: string | null
          saldo: number | null
          unidade: Database['public']['Enums']['unidade_medida'] | null
        }
        Relationships: []
      }
    }
    Functions: {
      consentimento_vigente: {
        Args: {
          p_finalidade: Database['public']['Enums']['finalidade_consentimento']
          p_titular_id: string
        }
        Returns: boolean
      }
      corrigir_frequencia: {
        Args: {
          p_frequencia_id: string
          p_justificada: boolean
          p_motivo_correcao: string | null
          p_motivo_justificativa: string | null
          p_presente: boolean
        }
        Returns: boolean
      }
      eh_coordenacao: { Args: never, Returns: boolean }
      estado_bloqueio_login: {
        Args: { p_email: string }
        Returns: {
          bloqueado: boolean
          bloqueado_ate: string | null
          tentativas_falhas: number
        }[]
      }
      imagem_autorizada_vigente: { Args: { p_titular_id: string }, Returns: boolean }
      registrar_tentativa_login: {
        Args: { p_email: string, p_sucesso: boolean }
        Returns: {
          bloqueado: boolean
          bloqueado_ate: string | null
          tentativas_falhas: number
        }[]
      }
      registrar_consentimentos: {
        Args: {
          p_consentimentos: Json
          p_familia_id: string | null
          p_imagem_autorizado: boolean
          p_meios: Database['public']['Enums']['meio_divulgacao'][]
          p_nome: string
          p_papel: Database['public']['Enums']['papel_titular']
        }
        Returns: string
      }
      tem_perfil: { Args: never, Returns: boolean }
    }
    Enums: {
      finalidade_consentimento:
        | 'cadastro_atendimento'
        | 'frequencia'
        | 'contato_familia'
        | 'relatorios_apoiadores'
      meio_divulgacao: 'site' | 'redes_sociais' | 'materiais_impressos'
      papel_titular: 'titular' | 'responsavel_legal'
      perfil_acesso: 'voluntario' | 'coordenacao'
      tipo_doador: 'pessoa' | 'organizacao'
      tipo_movimentacao: 'entrada' | 'saida'
      unidade_medida: 'unidade' | 'quilo' | 'pacote'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
