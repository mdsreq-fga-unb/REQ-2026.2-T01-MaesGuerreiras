<script setup lang="ts">
import type { AtividadeResposta } from '~/types/contratos'
import { campoDoErro, mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

const { data: atividades, error: erroCarregamento, refresh }
  = await useFetch<AtividadeResposta[]>('/api/atividades')

const modo = ref<'lista' | 'formulario'>('lista')
const atividadeId = ref<string | null>(null)

const titulo = ref('')
const tipo = ref('')
const data = ref('')
const horario = ref('')
const local = ref('')
const publico = ref('')

const enviando = ref(false)
const erroCampo = ref('')
const aviso = ref('')
const sucesso = ref('')

function limparMensagens() {
  erroCampo.value = ''
  aviso.value = ''
  sucesso.value = ''
}

function mostrarFalha(falha: unknown) {
  if (campoDoErro(falha)) {
    erroCampo.value = mensagemErro(falha)
  }
  else {
    aviso.value = mensagemErro(falha)
  }
}

function limparFormulario() {
  atividadeId.value = null
  titulo.value = ''
  tipo.value = ''
  data.value = ''
  horario.value = ''
  local.value = ''
  publico.value = ''
  erroCampo.value = ''
}

function abrirCadastro() {
  limparFormulario()
  limparMensagens()
  modo.value = 'formulario'
}

function abrirEdicao(atividade: AtividadeResposta) {
  atividadeId.value = atividade.id
  titulo.value = atividade.titulo
  tipo.value = atividade.tipo
  data.value = atividade.data
  horario.value = atividade.horario
  local.value = atividade.local
  publico.value = atividade.publico

  limparMensagens()
  modo.value = 'formulario'
}

function voltarParaLista() {
  modo.value = 'lista'
  limparFormulario()
  limparMensagens()
}

async function salvar() {
  limparMensagens()
  enviando.value = true

  const corpo = {
    titulo: titulo.value,
    tipo: tipo.value,
    data: data.value,
    horario: horario.value,
    local: local.value,
    publico: publico.value,
  }

  try {
    let atividade: AtividadeResposta

    if (atividadeId.value) {
      atividade = await $fetch<AtividadeResposta>(
        `/api/atividades/${atividadeId.value}`,
        {
          method: 'PATCH',
          body: corpo,
        },
      )

      sucesso.value = `Atividade "${atividade.titulo}" atualizada com sucesso.`
    }
    else {
      atividade = await $fetch<AtividadeResposta>('/api/atividades', {
        method: 'POST',
        body: corpo,
      })

      sucesso.value = `Atividade "${atividade.titulo}" cadastrada com sucesso.`
    }

    modo.value = 'lista'
    limparFormulario()
    await refresh()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function cancelarAtividade(atividade: AtividadeResposta) {
  if (!window.confirm(`Deseja realmente cancelar a atividade "${atividade.titulo}"?`)) {
    return
  }

  limparMensagens()
  enviando.value = true

  try {
    await $fetch<AtividadeResposta>(
      `/api/atividades/${atividade.id}/cancelar`,
      { method: 'POST' },
    )

    sucesso.value = `Atividade "${atividade.titulo}" cancelada com sucesso.`
    await refresh()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}
</script>

<template>
  <div>
    <CabecalhoPagina
      v-if="modo === 'formulario'"
      voltar="Atividades"
      :titulo="atividadeId ? 'Atualizar atividade' : 'Cadastrar atividade'"
      @voltar="voltarParaLista"
    />

    <CabecalhoPagina
      v-else
      secao="Agenda"
      titulo="Atividades"
    >
      <template #acoes>
        <button
          type="button"
          class="botao botao--primario"
          @click="abrirCadastro"
        >
          Nova atividade
        </button>
      </template>
    </CabecalhoPagina>

    <main class="pagina">
      <div
        v-if="sucesso"
        role="status"
        class="alerta alerta--sucesso"
      >
        {{ sucesso }}
      </div>

      <div
        v-if="aviso"
        role="alert"
        class="alerta alerta--erro"
      >
        {{ aviso }}
      </div>

      <div
        v-if="modo === 'formulario'"
        class="cartao"
      >
        <form
          class="cartao__corpo"
          novalidate
          @submit.prevent="salvar"
        >
          <div class="campo">
            <label for="titulo">Título</label>
            <input
              id="titulo"
              v-model="titulo"
              type="text"
              required
              :disabled="enviando"
            >
          </div>

          <div class="campo">
            <label for="tipo">Tipo de atividade</label>
            <input
              id="tipo"
              v-model="tipo"
              type="text"
              required
              :disabled="enviando"
            >
          </div>

          <div class="campo">
            <label for="data">Data</label>
            <input
              id="data"
              v-model="data"
              type="date"
              required
              :disabled="enviando"
            >
          </div>

          <div class="campo">
            <label for="horario">Horário</label>
            <input
              id="horario"
              v-model="horario"
              type="time"
              required
              :disabled="enviando"
            >
          </div>

          <div class="campo">
            <label for="local">Local</label>
            <input
              id="local"
              v-model="local"
              type="text"
              required
              :disabled="enviando"
            >
          </div>

          <div class="campo">
            <label for="publico">Público</label>
            <input
              id="publico"
              v-model="publico"
              type="text"
              required
              :disabled="enviando"
            >
          </div>

          <p
            v-if="erroCampo"
            role="alert"
            class="alerta alerta--erro"
          >
            {{ erroCampo }}
          </p>

          <div class="cartao__rodape acoes--fim">
            <button
              type="button"
              class="botao"
              :disabled="enviando"
              @click="voltarParaLista"
            >
              Voltar
            </button>

            <button
              type="submit"
              class="botao botao--primario"
              :disabled="enviando"
            >
              {{ enviando ? 'Salvando...' : atividadeId ? 'Salvar alterações' : 'Cadastrar atividade' }}
            </button>
          </div>
        </form>
      </div>

      <template v-else>
        <div class="cartao">
          <div
            v-if="erroCarregamento"
            role="alert"
            class="alerta alerta--erro"
          >
            Não foi possível carregar as atividades.
          </div>

          <div
            v-else-if="!atividades?.length"
            class="vazio"
          >
            Nenhuma atividade cadastrada.
          </div>

          <div
            v-else
            class="tabela-responsiva"
          >
            <table class="tabela">
              <thead>
                <tr>
                  <th>Atividade</th>
                  <th>Data</th>
                  <th>Horário</th>
                  <th>Local</th>
                  <th>Público</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                <tr
                  v-for="atividade in atividades"
                  :key="atividade.id"
                >
                  <td>
                    <strong>{{ atividade.titulo }}</strong>
                    <br>
                    {{ atividade.tipo }}
                  </td>

                  <td>{{ atividade.data }}</td>
                  <td>{{ atividade.horario }}</td>
                  <td>{{ atividade.local }}</td>
                  <td>{{ atividade.publico }}</td>

                  <td>
                    <span v-if="atividade.canceladaEm">
                      Cancelada
                    </span>
                    <span v-else>
                      Ativa
                    </span>
                  </td>

                  <td>
                    <div
                      v-if="!atividade.canceladaEm"
                      class="acoes-linha"
                    >
                      <button
                        type="button"
                        class="botao botao--pequeno"
                        :disabled="enviando"
                        @click="abrirEdicao(atividade)"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        class="botao botao--pequeno"
                        :disabled="enviando"
                        @click="cancelarAtividade(atividade)"
                      >
                        Cancelar
                      </button>
                    </div>

                    <span v-else>
                      Sem ações
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </main>
  </div>
</template>
