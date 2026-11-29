<script setup lang="ts">
import type { AtividadePublicaResposta } from '~/types/contratos'
import { mensagemErro } from '~/utils/http'

const inicio = ref('')
const fim = ref('')
const tipo = ref('')
const erroFiltro = ref('')

const filtrosAplicados = ref<{
  inicio?: string
  fim?: string
  tipo?: string
}>({})

const {
  data: atividades,
  pending,
  error,
} = await useFetch<AtividadePublicaResposta[]>('/api/agenda/atividades', {
  query: computed(() => filtrosAplicados.value),
})

const tiposDisponiveis = ref([
  ...new Set((atividades.value ?? []).map(atividade => atividade.tipo)),
].sort((a, b) => a.localeCompare(b, 'pt-BR')))

function consultar() {
  erroFiltro.value = ''

  if (inicio.value && fim.value && inicio.value > fim.value) {
    erroFiltro.value = 'A data inicial não pode ser posterior à data final.'
    return
  }

  filtrosAplicados.value = {
    ...(inicio.value ? { inicio: inicio.value } : {}),
    ...(fim.value ? { fim: fim.value } : {}),
    ...(tipo.value ? { tipo: tipo.value } : {}),
  }
}

function limparFiltros() {
  inicio.value = ''
  fim.value = ''
  tipo.value = ''
  erroFiltro.value = ''
  filtrosAplicados.value = {}
}

function formatarData(data: string) {
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}
</script>

<template>
  <main class="pagina-agenda">
    <header class="agenda-cabecalho">
      <div>
        <NuxtLink
          to="/"
          class="agenda-voltar"
        >
          ← Página inicial
        </NuxtLink>
        <h1>Agenda de atividades</h1>
        <p>Confira as atividades da Associação Mães Guerreiras.</p>
      </div>

      <NuxtLink to="/login">
        Entrar na área restrita
      </NuxtLink>
    </header>

    <section
      class="agenda-filtros"
      aria-labelledby="titulo-filtros"
    >
      <h2 id="titulo-filtros">
        Filtrar atividades
      </h2>

      <form
        class="agenda-formulario"
        @submit.prevent="consultar"
      >
        <label class="campo">
          Data inicial
          <input
            v-model="inicio"
            type="date"
          >
        </label>

        <label class="campo">
          Data final
          <input
            v-model="fim"
            type="date"
          >
        </label>

        <label class="campo">
          Tipo de atividade
          <select v-model="tipo">
            <option value="">Todos os tipos</option>
            <option
              v-for="opcao in tiposDisponiveis"
              :key="opcao"
              :value="opcao"
            >
              {{ opcao }}
            </option>
          </select>
        </label>

        <div class="agenda-acoes">
          <button
            class="botao botao--primario"
            type="submit"
          >
            Aplicar filtros
          </button>
          <button
            class="botao"
            type="button"
            @click="limparFiltros"
          >
            Limpar
          </button>
        </div>
      </form>

      <p
        v-if="erroFiltro"
        class="agenda-erro"
        role="alert"
      >
        {{ erroFiltro }}
      </p>
    </section>

    <section aria-labelledby="titulo-resultados">
      <div class="agenda-resultados-cabecalho">
        <h2 id="titulo-resultados">
          Atividades
        </h2>
        <span v-if="!pending && !error">
          {{ atividades?.length ?? 0 }}
          {{ atividades?.length === 1 ? 'atividade encontrada' : 'atividades encontradas' }}
        </span>
      </div>

      <p
        v-if="pending"
        role="status"
        class="agenda-mensagem"
      >
        Carregando atividades...
      </p>

      <div
        v-else-if="error"
        class="agenda-mensagem agenda-erro"
        role="alert"
      >
        Não foi possível carregar a agenda.
        {{ mensagemErro(error) }}
      </div>

      <div
        v-else-if="!atividades?.length"
        class="agenda-vazio"
        role="status"
      >
        <h3>Nenhuma atividade encontrada</h3>
        <p>Não há atividades correspondentes aos filtros selecionados.</p>
        <p>Experimente alterar o período ou o tipo de atividade.</p>
      </div>

      <div
        v-else
        class="agenda-lista"
      >
        <article
          v-for="atividade in atividades"
          :key="atividade.id"
          class="agenda-cartao"
        >
          <div class="agenda-cartao-topo">
            <span class="agenda-tipo">{{ atividade.tipo }}</span>
            <h3>{{ atividade.titulo }}</h3>
          </div>

          <dl class="agenda-detalhes">
            <div>
              <dt>Data</dt>
              <dd>{{ formatarData(atividade.data) }}</dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>{{ atividade.horario }}</dd>
            </div>
            <div>
              <dt>Local</dt>
              <dd>{{ atividade.local }}</dd>
            </div>
            <div>
              <dt>Público-alvo</dt>
              <dd>{{ atividade.publico }}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>

    <footer class="agenda-rodape">
      Associação Mães Guerreiras
    </footer>
  </main>
</template>

<style scoped>
.pagina-agenda {
  max-width: 1000px;
  margin: 0 auto;
  padding: 28px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.agenda-cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--borda-suave);
}

.agenda-cabecalho h1 {
  margin-top: 12px;
  font-size: 28px;
}

.agenda-cabecalho p {
  margin-top: 6px;
  color: var(--texto-2);
}

.agenda-voltar {
  color: var(--texto-2);
  text-decoration: none;
}

.agenda-filtros {
  padding: 22px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
  background: var(--branco);
}

.agenda-filtros h2,
.agenda-resultados-cabecalho h2 {
  font-size: 19px;
}

.agenda-formulario {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  align-items: end;
  margin-top: 18px;
}

.agenda-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.agenda-resultados-cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.agenda-resultados-cabecalho span {
  color: var(--texto-2);
  font-size: 14px;
}

.agenda-lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
}

.agenda-cartao {
  padding: 20px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
  background: var(--branco);
}

.agenda-tipo {
  display: inline-block;
  margin-bottom: 8px;
  color: var(--roxo);
  font-size: 13px;
  font-weight: 700;
}

.agenda-cartao h3 {
  font-size: 18px;
}

.agenda-detalhes {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.agenda-detalhes dt {
  color: var(--texto-2);
  font-size: 13px;
}

.agenda-detalhes dd {
  margin-top: 2px;
  overflow-wrap: anywhere;
}

.agenda-mensagem,
.agenda-vazio {
  padding: 24px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
  background: var(--branco);
}

.agenda-vazio h3 {
  margin-bottom: 8px;
}

.agenda-vazio p + p {
  margin-top: 6px;
}

.agenda-erro {
  color: var(--erro);
}

.agenda-rodape {
  padding-top: 20px;
  border-top: 1px solid var(--borda-suave);
  text-align: center;
  color: var(--texto-2);
}

@media (max-width: 600px) {
  .pagina-agenda {
    padding: 18px 16px 32px;
  }

  .agenda-filtros {
    padding: 16px;
  }

  .agenda-cabecalho h1 {
    font-size: 24px;
  }
}
</style>
