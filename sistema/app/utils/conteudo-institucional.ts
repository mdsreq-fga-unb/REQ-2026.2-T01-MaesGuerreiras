export interface ContatoInstitucional {
  tipo: string
  informacao: string
}

export interface ConteudoInstitucional {
  historico: string
  missao: string
  endereco: string
  contatos: ContatoInstitucional[]
}

export type DadosConteudoInstitucional = Partial<ConteudoInstitucional>

interface ErroValidacao {
  campo: string
  mensagem: string
}

interface ResultadoValidacao {
  dados: DadosConteudoInstitucional | null
  erro: ErroValidacao | null
}

const CAMPOS = ['historico', 'missao', 'endereco', 'contatos'] as const

export function prepararConteudoInstitucional(
  corpo: unknown,
  registroExistente: boolean,
): ResultadoValidacao {
  if (
    !corpo
    || typeof corpo !== 'object'
    || Array.isArray(corpo)
  ) {
    return {
      dados: null,
      erro: {
        campo: 'corpo',
        mensagem: 'Informe os dados do conteúdo institucional.',
      },
    }
  }

  const entrada = corpo as Record<string, unknown>
  const camposEnviados = Object.keys(entrada)

  if (camposEnviados.length === 0) {
    return {
      dados: null,
      erro: {
        campo: 'corpo',
        mensagem: 'Informe pelo menos um campo para atualizar.',
      },
    }
  }

  const campoDesconhecido = camposEnviados.find(
    campo => !CAMPOS.includes(campo as typeof CAMPOS[number]),
  )

  if (campoDesconhecido) {
    return {
      dados: null,
      erro: {
        campo: campoDesconhecido,
        mensagem: 'Campo não permitido no conteúdo institucional.',
      },
    }
  }

  if (!registroExistente) {
    const campoAusente = CAMPOS.find(
      campo => !Object.prototype.hasOwnProperty.call(entrada, campo),
    )

    if (campoAusente) {
      return {
        dados: null,
        erro: {
          campo: campoAusente,
          mensagem: 'Todos os campos são obrigatórios na primeira publicação.',
        },
      }
    }
  }

  const dados: DadosConteudoInstitucional = {}

  for (const campo of CAMPOS) {
    if (!Object.prototype.hasOwnProperty.call(entrada, campo)) {
      continue
    }

    const valor = entrada[campo]

    if (campo === 'contatos') {
      if (!Array.isArray(valor) || valor.length === 0) {
        return {
          dados: null,
          erro: {
            campo,
            mensagem: 'Informe pelo menos um contato.',
          },
        }
      }

      const contatos: ContatoInstitucional[] = []

      for (const contato of valor) {
        if (
          !contato
          || typeof contato !== 'object'
          || typeof contato.tipo !== 'string'
          || !contato.tipo.trim()
          || typeof contato.informacao !== 'string'
          || !contato.informacao.trim()
        ) {
          return {
            dados: null,
            erro: {
              campo,
              mensagem: 'Preencha o tipo e a informação de todos os contatos.',
            },
          }
        }

        contatos.push({
          tipo: contato.tipo.trim(),
          informacao: contato.informacao.trim(),
        })
      }

      dados.contatos = contatos
      continue
    }

    if (typeof valor !== 'string' || !valor.trim()) {
      return {
        dados: null,
        erro: {
          campo,
          mensagem: `Informe ${campo} da associação.`,
        },
      }
    }

    dados[campo] = valor.trim()
  }

  return { dados, erro: null }
}
