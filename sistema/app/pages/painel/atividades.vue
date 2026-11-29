<script setup lang="ts">
import type { AtividadeResposta } from '~/types/contratos'
import { campoDoErro, mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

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

function limparFormulario() {
  titulo.value = ''
  tipo.value = ''
  data.value = ''
  horario.value = ''
  local.value = ''
  publico.value = ''
  erroCampo.value = ''
}

async function cadastrar() {
  erroCampo.value = ''
  aviso.value = ''
  sucesso.value = ''

  enviando.value = true

  try {
    const atividade = await $fetch<AtividadeResposta>('/api/atividades', {
      method: 'POST',
      body: {
        titulo: titulo.value,
        tipo: tipo.value,
        data: data.value,
        horario: horario.value,
        local: local.value,
        publico: publico.value,
      },
    })

    sucesso.value = `Atividade "${atividade.titulo}" cadastrada com sucesso.`
    limparFormulario()
  }
  catch (falha) {
    erroCampo.value = campoDoErro(falha) ?? ''
    aviso.value = mensagemErro(falha)
  }
  finally {
    enviando.value = false
  }
}
</script>

<template>
  <div>
    <CabecalhoPagina
      secao="Agenda"
      titulo="Cadastrar atividade"
    />

    <main class="pagina pagina--estreita">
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

      <div class="alerta alerta--aviso">
        <strong>Cadastro de atividades</strong>
        <span>
          Informe os dados da atividade para incluí-la na agenda.
          Todos os campos são obrigatórios.
        </span>
      </div>

      <form
        class="cartao"
        novalidate
        @submit.prevent="cadastrar"
      >
        <div class="cartao__corpo">
          <label class="campo">
            Título da atividade *
            <input
              v-model="titulo"
              type="text"
              required
              :aria-invalid="erroCampo === 'titulo'"
            >
          </label>

          <label class="campo">
            Tipo da atividade *
            <input
              v-model="tipo"
              type="text"
              required
              placeholder="Ex.: Oficina, palestra, evento"
              :aria-invalid="erroCampo === 'tipo'"
            >
          </label>

          <label class="campo">
            Data *
            <input
              v-model="data"
              type="date"
              required
              :aria-invalid="erroCampo === 'data'"
            >
          </label>

          <label class="campo">
            Horário *
            <input
              v-model="horario"
              type="text"
              required
              placeholder="Ex.: 14:00 às 16:00"
              :aria-invalid="erroCampo === 'horario'"
            >
          </label>

          <label class="campo">
            Local *
            <input
              v-model="local"
              type="text"
              required
              placeholder="Local onde ocorrerá a atividade"
              :aria-invalid="erroCampo === 'local'"
            >
          </label>

          <label class="campo">
            Público *
            <input
              v-model="publico"
              type="text"
              required
              placeholder="Ex.: Mães, crianças e voluntários"
              :aria-invalid="erroCampo === 'publico'"
            >
          </label>
        </div>

        <div class="cartao__rodape acoes--fim">
          <button
            type="button"
            class="botao"
            :disabled="enviando"
            @click="limparFormulario"
          >
            Limpar
          </button>

          <button
            type="submit"
            class="botao botao--primario"
            :disabled="enviando"
          >
            {{ enviando ? 'Cadastrando...' : 'Cadastrar atividade' }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>
