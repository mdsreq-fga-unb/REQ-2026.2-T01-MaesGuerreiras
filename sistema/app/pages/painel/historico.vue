<script setup lang="ts">
import type {
  AlteracaoHistorico,
  DoadorResposta,
  FamiliaResposta,
  ParticipanteResposta,
  TipoHistorico,
} from '~/types/contratos'
import { formatarData } from '~/utils/formato'
import { formatarValorHistorico, rotuloCampo, TIPOS_HISTORICO } from '~/utils/historico'
import { mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

const { data: participantes } = await useFetch<ParticipanteResposta[]>('/api/participantes', { query: { situacao: 'todos' }, lazy: true })
const { data: familias } = await useFetch<FamiliaResposta[]>('/api/familias', { query: { situacao: 'todas' }, lazy: true })
const { data: doadores } = await useFetch<DoadorResposta[]>('/api/doadores', { lazy: true })

const tipo = ref<TipoHistorico>('participante')
const cadastroId = ref('')
const historico = ref<AlteracaoHistorico[] | null>(null)
const consultado = ref('')
const erro = ref('')
const carregando = ref(false)

const opcoes = computed(() => {
  if (tipo.value === 'participante') {
    return (participantes.value ?? []).map(p => ({ id: p.id, nome: p.situacao === 'inativo' ? `${p.nome} (inativo)` : p.nome }))
  }
  if (tipo.value === 'familia') {
    return (familias.value ?? []).map(f => ({ id: f.id, nome: f.situacao === 'inativa' ? `${f.nomeResponsavel} (inativa)` : f.nomeResponsavel }))
  }
  return (doadores.value ?? []).map(d => ({ id: d.id, nome: d.nome }))
})

watch(tipo, () => {
  cadastroId.value = ''
  historico.value = null
  erro.value = ''
})

async function consultar() {
  erro.value = ''
  carregando.value = true
  try {
    historico.value = await $fetch<AlteracaoHistorico[]>(`/api/historico/${tipo.value}/${cadastroId.value}`)
    consultado.value = opcoes.value.find(o => o.id === cadastroId.value)?.nome ?? ''
  }
  catch (falha) {
    historico.value = null
    erro.value = mensagemErro(falha)
  }
  finally {
    carregando.value = false
  }
}
</script>

<template>
  <div>
    <CabecalhoPagina
      titulo="Histórico de alterações"
      descricao="Quem alterou, quando e o que mudou em participantes, famílias, doadores e registros de frequência (RF44, RNF19)"
    />

    <div class="cartao">
      <form
        class="filtros"
        @submit.prevent="consultar"
      >
        <div class="campo">
          <label for="h-tipo">Cadastro de</label>
          <select
            id="h-tipo"
            v-model="tipo"
          >
            <option
              v-for="(rotulo, valor) in TIPOS_HISTORICO"
              :key="valor"
              :value="valor"
            >
              {{ rotulo }}
            </option>
          </select>
        </div>
        <div class="campo campo--largo">
          <label for="h-cadastro">{{ TIPOS_HISTORICO[tipo] }} *</label>
          <select
            id="h-cadastro"
            v-model="cadastroId"
            required
          >
            <option value="">
              Selecione...
            </option>
            <option
              v-for="o in opcoes"
              :key="o.id"
              :value="o.id"
            >
              {{ o.nome }}
            </option>
          </select>
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="carregando || !cadastroId"
        >
          {{ carregando ? 'Consultando...' : 'Consultar histórico' }}
        </button>
      </form>
      <p
        v-if="tipo === 'participante'"
        class="campo__dica"
      >
        O histórico do participante inclui as justificativas de falta e as correções de frequência (RF29, RF30).
      </p>

      <p
        v-if="erro"
        class="aviso aviso--erro"
      >
        {{ erro }}
      </p>
      <template v-else-if="historico">
        <div
          v-if="!historico.length"
          class="vazio"
        >
          Nenhuma alteração registrada para {{ consultado }}.
        </div>
        <div
          v-else
          class="tabela-rolagem"
        >
          <h3 class="secao-titulo">
            {{ consultado }}: {{ historico.length }} {{ historico.length === 1 ? 'alteração' : 'alterações' }}
          </h3>
          <table class="tabela">
            <thead>
              <tr>
                <th>Data e hora</th>
                <th>Autor</th>
                <th>Campo</th>
                <th>Valor anterior</th>
                <th>Valor novo</th>
                <th>Motivo</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="a in historico"
                :key="a.id"
              >
                <td>{{ formatarData(a.alteradoEm) }}</td>
                <td>{{ a.autor }}</td>
                <td>
                  {{ rotuloCampo(a.campo) }}
                  <span
                    v-if="a.contexto"
                    class="campo__dica contexto"
                  >{{ a.contexto }}</span>
                </td>
                <td>{{ formatarValorHistorico(a.campo, a.valorAnterior) }}</td>
                <td>{{ formatarValorHistorico(a.campo, a.valorNovo) }}</td>
                <td>{{ a.motivo ?? '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.cartao {
  padding: 20px 24px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
  margin-bottom: 0.5rem;
}
.filtros .campo {
  min-width: 160px;
}
.filtros .campo--largo {
  min-width: 260px;
}
.secao-titulo {
  margin-top: 1.25rem;
}
.tabela-rolagem {
  overflow-x: auto;
}
.contexto {
  display: block;
}
</style>
