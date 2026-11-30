<script setup lang="ts">
import { mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

interface Contato {
  tipo: string
  informacao: string
}

interface ConteudoInstitucional {
  historico: string
  missao: string
  endereco: string
  contatos: Contato[]
  atualizado_em?: string
}

const { data, error, refresh } = await useFetch<ConteudoInstitucional | null>(
  '/api/conteudo-institucional',
)

const historico = ref(data.value?.historico ?? '')
const missao = ref(data.value?.missao ?? '')
const endereco = ref(data.value?.endereco ?? '')
const contatos = ref<Contato[]>(
  data.value?.contatos?.length
    ? data.value.contatos.map(item => ({ ...item }))
    : [{ tipo: '', informacao: '' }],
)

const enviando = ref(false)
const aviso = ref('')
const sucesso = ref('')

function adicionarContato() {
  contatos.value.push({ tipo: '', informacao: '' })
}

function removerContato(indice: number) {
  if (contatos.value.length > 1) {
    contatos.value.splice(indice, 1)
  }
}

async function publicar() {
  aviso.value = ''
  sucesso.value = ''

  if (!historico.value.trim()) {
    aviso.value = 'Informe o histórico da associação.'
    return
  }

  if (!missao.value.trim()) {
    aviso.value = 'Informe a missão da associação.'
    return
  }

  if (!endereco.value.trim()) {
    aviso.value = 'Informe o endereço da associação.'
    return
  }

  if (contatos.value.some(item => !item.tipo.trim() || !item.informacao.trim())) {
    aviso.value = 'Preencha o tipo e a informação de todos os contatos.'
    return
  }

  enviando.value = true

  try {
    await $fetch('/api/conteudo-institucional', {
      method: 'PATCH',
      body: {
        historico: historico.value,
        missao: missao.value,
        endereco: endereco.value,
        contatos: contatos.value,
      },
    })

    sucesso.value = 'Conteúdo institucional publicado com sucesso.'
    await refresh()
  }
  catch (falha) {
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
      secao="Institucional"
      titulo="Conteúdo institucional"
    />

    <main class="pagina pagina--estreita">
      <div
        v-if="error"
        role="alert"
        class="alerta alerta--erro"
      >
        {{ mensagemErro(error) }}
      </div>

      <div
        v-if="aviso"
        role="alert"
        class="alerta alerta--erro"
      >
        {{ aviso }}
      </div>

      <div
        v-if="sucesso"
        role="status"
        class="alerta alerta--sucesso"
      >
        {{ sucesso }}
      </div>

      <div class="alerta alerta--aviso">
        <strong>Publicação institucional</strong>
        <span>
          As informações salvas nesta tela ficam disponíveis na página pública
          da Associação Mães Guerreiras.
        </span>
      </div>

      <form
        class="cartao"
        novalidate
        @submit.prevent="publicar"
      >
        <div class="cartao__topo">
          <p>Todos os campos são obrigatórios.</p>
        </div>

        <div class="cartao__corpo">
          <label class="campo">
            Histórico da associação *
            <textarea
              v-model="historico"
              rows="7"
              required
              placeholder="Conte a história da Associação Mães Guerreiras..."
            />
          </label>

          <label class="campo">
            Missão da associação *
            <textarea
              v-model="missao"
              rows="5"
              required
              placeholder="Descreva a missão da associação..."
            />
          </label>

          <label class="campo">
            Endereço *
            <textarea
              v-model="endereco"
              rows="3"
              required
              placeholder="Informe o endereço da associação..."
            />
          </label>

          <fieldset class="grupo">
            <legend>Formas de contato *</legend>

            <p class="campo__dica">
              Cadastre telefone, WhatsApp, e-mail, Instagram ou outras formas
              de contato.
            </p>

            <div
              v-for="(contato, indice) in contatos"
              :key="indice"
              class="contato"
            >
              <label class="campo">
                Tipo de contato
                <input
                  v-model="contato.tipo"
                  type="text"
                  required
                  placeholder="Ex.: WhatsApp"
                >
              </label>

              <label class="campo">
                Informação
                <input
                  v-model="contato.informacao"
                  type="text"
                  required
                  placeholder="Ex.: (61) 99999-9999"
                >
              </label>

              <button
                v-if="contatos.length > 1"
                type="button"
                class="botao botao--pequeno"
                @click="removerContato(indice)"
              >
                Remover contato
              </button>
            </div>

            <button
              type="button"
              class="botao"
              @click="adicionarContato"
            >
              + Adicionar contato
            </button>
          </fieldset>
        </div>

        <div class="cartao__rodape acoes--fim">
          <button
            type="submit"
            class="botao botao--primario"
            :disabled="enviando"
          >
            {{ enviando ? 'Publicando...' : 'Publicar conteúdo' }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<style scoped>
.contato {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid var(--borda-suave);
}

.contato .botao {
  justify-self: start;
}

@media (max-width: 600px) {
  .contato {
    grid-template-columns: 1fr;
  }
}
</style>
