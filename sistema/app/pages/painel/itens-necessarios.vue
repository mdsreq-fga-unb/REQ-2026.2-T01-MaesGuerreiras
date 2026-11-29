<script setup lang="ts">
import type { CategoriaResposta, ItemNecessarioResposta } from '~/types/contratos'
import type { UnidadeMedida } from '~/utils/doacoes'
import { abreviarUnidade, formatarData, formatarNumero } from '~/utils/formato'
import { campoDoErro, mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

const { data: itens, error, refresh } = await useFetch<ItemNecessarioResposta[]>('/api/itens-necessarios')
const { data: categorias } = await useFetch<CategoriaResposta[]>('/api/categorias')

const categoriaId = ref('')
const quantidade = ref<number | undefined>(undefined)
const enviando = ref(false)
const erroCampo = ref('')
const aviso = ref('')
const sucesso = ref('')

const categoriasDisponiveis = computed(() => {
  const publicadas = new Set((itens.value ?? []).map(i => i.categoriaId))
  return (categorias.value ?? []).filter(c => !publicadas.has(c.id))
})

const unidadeEscolhida = computed(() => categorias.value?.find(c => c.id === categoriaId.value)?.unidade)

async function publicar() {
  erroCampo.value = ''
  aviso.value = ''
  sucesso.value = ''
  enviando.value = true
  try {
    const item = await $fetch<ItemNecessarioResposta>('/api/itens-necessarios', {
      method: 'POST',
      body: { categoriaId: categoriaId.value, quantidade: quantidade.value || null },
    })
    sucesso.value = `"${item.categoria}" incluído na lista pública.`
    categoriaId.value = ''
    quantidade.value = undefined
    await refresh()
  }
  catch (falha) {
    if (campoDoErro(falha)) erroCampo.value = mensagemErro(falha)
    else aviso.value = mensagemErro(falha)
  }
  finally {
    enviando.value = false
  }
}

async function remover(item: ItemNecessarioResposta) {
  if (!window.confirm(`Remover "${item.categoria}" da lista pública?`)) return
  aviso.value = ''
  sucesso.value = ''
  enviando.value = true
  try {
    await $fetch(`/api/itens-necessarios/${item.id}/remover`, { method: 'POST' })
    sucesso.value = `"${item.categoria}" removido da lista pública.`
    await refresh()
  }
  catch (falha) {
    aviso.value = mensagemErro(falha)
  }
  finally {
    enviando.value = false
  }
}

function unidade(valor: string) {
  return abreviarUnidade(valor as UnidadeMedida)
}
</script>

<template>
  <div>
    <CabecalhoPagina
      titulo="Itens necessários"
      descricao="Lista pública do que a associação precisa receber (RF13, RN03)"
    />

    <div
      v-if="sucesso"
      class="aviso aviso--sucesso"
      role="status"
    >
      {{ sucesso }}
    </div>
    <div
      v-if="aviso"
      class="aviso aviso--erro"
      role="alert"
    >
      {{ aviso }}
    </div>

    <div class="cartao">
      <form
        class="formulario"
        @submit.prevent="publicar"
      >
        <div class="campo-grupo">
          <div class="campo">
            <label for="i-categoria">Categoria *</label>
            <select
              id="i-categoria"
              v-model="categoriaId"
              required
            >
              <option value="">
                Selecione...
              </option>
              <option
                v-for="c in categoriasDisponiveis"
                :key="c.id"
                :value="c.id"
              >
                {{ c.nome }}
              </option>
            </select>
          </div>
          <div class="campo">
            <label for="i-quantidade">Quantidade desejada (opcional){{ unidadeEscolhida ? ` em ${abreviarUnidade(unidadeEscolhida)}` : '' }}</label>
            <input
              id="i-quantidade"
              v-model.number="quantidade"
              type="number"
              min="0.001"
              step="any"
            >
          </div>
        </div>
        <p class="campo__dica">
          A lista é mantida só por aqui: o saldo de itens não inclui nem remove nada automaticamente.
        </p>
        <p
          v-if="erroCampo"
          class="campo__erro"
        >
          {{ erroCampo }}
        </p>
        <div class="formulario__acoes">
          <button
            type="submit"
            class="botao botao--primario"
            :disabled="enviando"
          >
            Incluir na lista pública
          </button>
        </div>
      </form>

      <div
        v-if="error"
        class="aviso aviso--erro"
      >
        Não foi possível carregar a lista.
      </div>
      <div
        v-else-if="!itens?.length"
        class="vazio"
      >
        Nenhum item publicado. A área pública informa que não há itens na lista.
      </div>
      <table
        v-else
        class="tabela"
      >
        <thead>
          <tr>
            <th>Categoria</th>
            <th>Quantidade desejada</th>
            <th>Publicado em</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in itens"
            :key="item.id"
          >
            <td><strong>{{ item.categoria }}</strong></td>
            <td>{{ item.quantidade ? `${formatarNumero(item.quantidade)} ${unidade(item.unidade)}` : 'Sem quantidade' }}</td>
            <td>{{ formatarData(item.publicadoEm) }}</td>
            <td>
              <button
                type="button"
                class="botao botao--pequeno botao--perigo"
                :disabled="enviando"
                @click="remover(item)"
              >
                Remover
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.campo-grupo {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.campo-grupo .campo {
  flex: 1;
  min-width: 200px;
}
</style>
