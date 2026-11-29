<script setup lang="ts">
import type { ItemNecessarioResposta } from '~/types/contratos'
import type { UnidadeMedida } from '~/utils/doacoes'
import { abreviarUnidade, formatarNumero } from '~/utils/formato'
import { mensagemErro } from '~/utils/http'

interface ContatoInstitucional {
  tipo: string
  informacao: string
}

interface ConteudoInstitucional {
  historico: string
  missao: string
  endereco: string
  contatos: ContatoInstitucional[]
  atualizado_em: string
}

const {
  data: conteudo,
  pending,
  error,
} = await useFetch<ConteudoInstitucional | null>(
  '/api/conteudo-institucional',
)

const { data: itensNecessarios, error: erroItens } = await useFetch<ItemNecessarioResposta[]>('/api/itens-necessarios', { lazy: true })
</script>

<template>
  <main class="pagina-publica">
    <header class="cabecalho">
      <h1>Associação Mães Guerreiras</h1>
      <NuxtLink to="/login">
        Entrar na área restrita
      </NuxtLink>
      <NuxtLink to="/agenda">
        Consultar agenda de atividades
      </NuxtLink>
    </header>

    <section class="conteudo">
      <div
        v-if="pending"
        role="status"
      >
        Carregando informações institucionais...
      </div>

      <div
        v-else-if="error"
        role="alert"
      >
        Não foi possível carregar as informações institucionais.
        {{ mensagemErro(error) }}
      </div>

      <div v-else-if="!conteudo">
        <h2>Bem-vindo!</h2>
        <p>
          As informações institucionais da associação estarão disponíveis aqui
          em breve.
        </p>
      </div>

      <template v-else>
        <section>
          <h2>Nossa história</h2>
          <p class="texto">
            {{ conteudo.historico }}
          </p>
        </section>

        <section>
          <h2>Nossa missão</h2>
          <p class="texto">
            {{ conteudo.missao }}
          </p>
        </section>

        <section>
          <h2>Onde estamos</h2>
          <p class="texto">
            {{ conteudo.endereco }}
          </p>
        </section>

        <section>
          <h2>Fale conosco</h2>
          <ul>
            <li
              v-for="(contato, indice) in conteudo.contatos"
              :key="indice"
            >
              <strong>{{ contato.tipo }}:</strong>
              {{ contato.informacao }}
            </li>
          </ul>
        </section>
      </template>
      <section class="necessidades">
        <h2>Do que precisamos</h2>
        <p
          v-if="erroItens"
          role="alert"
        >
          Não foi possível carregar a lista de itens necessários.
        </p>
        <p v-else-if="!itensNecessarios?.length">
          No momento não há itens na lista de necessidades.
        </p>
        <ul v-else>
          <li
            v-for="item in itensNecessarios"
            :key="item.id"
          >
            <strong>{{ item.categoria }}</strong>
            <span v-if="item.quantidade"> · {{ formatarNumero(item.quantidade) }} {{ abreviarUnidade(item.unidade as UnidadeMedida) }}</span>
          </li>
        </ul>
      </section>
    </section>

    <footer>
      Associação Mães Guerreiras
    </footer>
  </main>
</template>

<style scoped>
.pagina-publica {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
}

.cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--borda-suave);
}

.conteudo {
  display: grid;
  gap: 28px;
  padding: 32px 0;
}

.conteudo section {
  display: grid;
  gap: 12px;
}

.texto {
  white-space: pre-wrap;
  line-height: 1.7;
}

footer {
  padding: 20px 0;
  border-top: 1px solid var(--borda-suave);
  text-align: center;
}

@media (max-width: 600px) {
  .pagina-publica {
    padding: 16px;
  }

  .cabecalho {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
