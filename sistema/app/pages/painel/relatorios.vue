<script setup lang="ts">
import type {
  CategoriaResposta,
  DoadorResposta,
  ParticipanteSinalizado,
  RelatorioDoacoesRecebidas,
  RelatorioFrequenciaTurma,
  TurmaResposta,
} from '~/types/contratos'
import type { UnidadeMedida } from '~/utils/doacoes'
import { abreviarUnidade, formatarData, formatarNumero } from '~/utils/formato'
import { mensagemErro } from '~/utils/http'
import { LIMITE_FALTAS_SEGUIDAS } from '~/utils/relatorios'

definePageMeta({
  middleware: 'coordenacao',
})

const aba = ref<'doacoes' | 'frequencia' | 'sinalizados'>('doacoes')

const { data: categorias } = await useFetch<CategoriaResposta[]>('/api/categorias', { lazy: true })
const { data: doadores } = await useFetch<DoadorResposta[]>('/api/doadores', { lazy: true })
const { data: turmas } = await useFetch<TurmaResposta[]>('/api/turmas', { lazy: true })
const { data: sinalizados, error: erroSinalizados, pending: carregandoSinalizados } = await useFetch<ParticipanteSinalizado[]>('/api/relatorios/sinalizados', { lazy: true })

const filtroDoacoes = reactive({ inicio: '', fim: '', categoriaId: '', doadorId: '' })
const relatorioDoacoes = ref<RelatorioDoacoesRecebidas | null>(null)
const erroDoacoes = ref('')
const gerandoDoacoes = ref(false)

async function gerarDoacoes() {
  erroDoacoes.value = ''
  gerandoDoacoes.value = true
  try {
    relatorioDoacoes.value = await $fetch<RelatorioDoacoesRecebidas>('/api/relatorios/doacoes-recebidas', {
      query: Object.fromEntries(Object.entries(filtroDoacoes).filter(([, valor]) => valor)),
    })
  }
  catch (falha) {
    relatorioDoacoes.value = null
    erroDoacoes.value = mensagemErro(falha)
  }
  finally {
    gerandoDoacoes.value = false
  }
}

const filtroFrequencia = reactive({ turmaId: '', recorte: 'periodo' as 'periodo' | 'encontro', inicio: '', fim: '', encontro: '' })
const relatorioFrequencia = ref<RelatorioFrequenciaTurma | null>(null)
const erroFrequencia = ref('')
const gerandoFrequencia = ref(false)

async function gerarFrequencia() {
  erroFrequencia.value = ''
  gerandoFrequencia.value = true
  const porEncontro = filtroFrequencia.recorte === 'encontro'
  const query: Record<string, string> = { turmaId: filtroFrequencia.turmaId }
  const inicio = porEncontro ? filtroFrequencia.encontro : filtroFrequencia.inicio
  const fim = porEncontro ? filtroFrequencia.encontro : filtroFrequencia.fim
  if (inicio) query.inicio = inicio
  if (fim) query.fim = fim
  try {
    relatorioFrequencia.value = await $fetch<RelatorioFrequenciaTurma>('/api/relatorios/frequencia-turma', { query })
  }
  catch (falha) {
    relatorioFrequencia.value = null
    erroFrequencia.value = mensagemErro(falha)
  }
  finally {
    gerandoFrequencia.value = false
  }
}

const ROTULOS_REGISTRO = { presente: 'P', falta: 'F', justificada: 'FJ' } as const

function unidade(valor: string) {
  return abreviarUnidade(valor as UnidadeMedida)
}
</script>

<template>
  <div>
    <CabecalhoPagina
      titulo="Relatórios"
      descricao="Doações recebidas, frequência por turma e participantes sinalizados (RF32, RF33, RF35)"
    />

    <div
      class="abas"
      role="tablist"
    >
      <button
        type="button"
        role="tab"
        :aria-selected="aba === 'doacoes'"
        class="botao botao--pequeno"
        :class="aba === 'doacoes' ? 'botao--primario' : 'botao--secundario'"
        @click="aba = 'doacoes'"
      >
        Doações recebidas
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="aba === 'frequencia'"
        class="botao botao--pequeno"
        :class="aba === 'frequencia' ? 'botao--primario' : 'botao--secundario'"
        @click="aba = 'frequencia'"
      >
        Frequência por turma
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="aba === 'sinalizados'"
        class="botao botao--pequeno"
        :class="aba === 'sinalizados' ? 'botao--primario' : 'botao--secundario'"
        @click="aba = 'sinalizados'"
      >
        Participantes sinalizados{{ sinalizados?.length ? ` (${sinalizados.length})` : '' }}
      </button>
    </div>

    <div
      v-if="aba === 'doacoes'"
      class="cartao"
    >
      <form
        class="filtros"
        @submit.prevent="gerarDoacoes"
      >
        <div class="campo">
          <label for="d-inicio">De</label>
          <input
            id="d-inicio"
            v-model="filtroDoacoes.inicio"
            type="date"
          >
        </div>
        <div class="campo">
          <label for="d-fim">Até</label>
          <input
            id="d-fim"
            v-model="filtroDoacoes.fim"
            type="date"
          >
        </div>
        <div class="campo">
          <label for="d-categoria">Categoria</label>
          <select
            id="d-categoria"
            v-model="filtroDoacoes.categoriaId"
          >
            <option value="">
              Todas
            </option>
            <option
              v-for="c in categorias"
              :key="c.id"
              :value="c.id"
            >
              {{ c.nome }}
            </option>
          </select>
        </div>
        <div class="campo">
          <label for="d-doador">Doador</label>
          <select
            id="d-doador"
            v-model="filtroDoacoes.doadorId"
          >
            <option value="">
              Todos
            </option>
            <option
              v-for="d in doadores"
              :key="d.id"
              :value="d.id"
            >
              {{ d.nome }}
            </option>
          </select>
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="gerandoDoacoes"
        >
          {{ gerandoDoacoes ? 'Gerando...' : 'Gerar relatório' }}
        </button>
      </form>

      <p
        v-if="erroDoacoes"
        class="aviso aviso--erro"
      >
        {{ erroDoacoes }}
      </p>
      <template v-else-if="relatorioDoacoes">
        <div
          v-if="!relatorioDoacoes.itens.length"
          class="vazio"
        >
          Nenhum recebimento encontrado para os filtros escolhidos.
        </div>
        <template v-else>
          <h3 class="secao-titulo">
            Total por categoria
          </h3>
          <table class="tabela">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="t in relatorioDoacoes.totais"
                :key="t.categoriaId"
              >
                <td>{{ t.categoria }}</td>
                <td>{{ formatarNumero(t.quantidade) }} {{ unidade(t.unidade) }}</td>
              </tr>
            </tbody>
          </table>

          <h3 class="secao-titulo">
            Recebimentos ({{ relatorioDoacoes.itens.length }})
          </h3>
          <table class="tabela">
            <thead>
              <tr>
                <th>Data</th>
                <th>Categoria</th>
                <th>Doador</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="i in relatorioDoacoes.itens"
                :key="i.id"
              >
                <td>{{ formatarData(i.data) }}</td>
                <td>{{ i.categoria }}</td>
                <td>{{ i.doador }}</td>
                <td>{{ formatarNumero(i.quantidade) }} {{ unidade(i.unidade) }}</td>
              </tr>
            </tbody>
          </table>
        </template>
      </template>
    </div>

    <div
      v-else-if="aba === 'frequencia'"
      class="cartao"
    >
      <form
        class="filtros"
        @submit.prevent="gerarFrequencia"
      >
        <div class="campo">
          <label for="f-turma">Turma *</label>
          <select
            id="f-turma"
            v-model="filtroFrequencia.turmaId"
            required
          >
            <option value="">
              Selecione...
            </option>
            <option
              v-for="t in turmas"
              :key="t.id"
              :value="t.id"
            >
              {{ t.atividade }}
            </option>
          </select>
        </div>
        <div class="campo">
          <label for="f-recorte">Recorte</label>
          <select
            id="f-recorte"
            v-model="filtroFrequencia.recorte"
          >
            <option value="periodo">
              Período
            </option>
            <option value="encontro">
              Encontro
            </option>
          </select>
        </div>
        <template v-if="filtroFrequencia.recorte === 'periodo'">
          <div class="campo">
            <label for="f-inicio">De</label>
            <input
              id="f-inicio"
              v-model="filtroFrequencia.inicio"
              type="date"
            >
          </div>
          <div class="campo">
            <label for="f-fim">Até</label>
            <input
              id="f-fim"
              v-model="filtroFrequencia.fim"
              type="date"
            >
          </div>
        </template>
        <div
          v-else
          class="campo"
        >
          <label for="f-encontro">Data do encontro *</label>
          <input
            id="f-encontro"
            v-model="filtroFrequencia.encontro"
            type="date"
            required
          >
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="gerandoFrequencia"
        >
          {{ gerandoFrequencia ? 'Gerando...' : 'Gerar relatório' }}
        </button>
      </form>

      <p
        v-if="erroFrequencia"
        class="aviso aviso--erro"
      >
        {{ erroFrequencia }}
      </p>
      <template v-else-if="relatorioFrequencia">
        <div
          v-if="!relatorioFrequencia.participantes.length"
          class="vazio"
        >
          Nenhum registro de frequência para esta turma no recorte escolhido.
        </div>
        <div
          v-else
          class="tabela-rolagem"
        >
          <p class="campo__dica">
            P = presente · F = falta · FJ = falta justificada · — = sem registro no encontro
          </p>
          <table class="tabela">
            <thead>
              <tr>
                <th>Participante</th>
                <th
                  v-for="e in relatorioFrequencia.encontros"
                  :key="e.chamadaId"
                >
                  {{ formatarData(e.data) }}
                </th>
                <th>Presenças</th>
                <th>Faltas</th>
                <th>Justificadas</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="p in relatorioFrequencia.participantes"
                :key="p.id"
              >
                <td>{{ p.nome }}</td>
                <td
                  v-for="e in relatorioFrequencia.encontros"
                  :key="e.chamadaId"
                >
                  {{ p.registros[e.chamadaId] ? ROTULOS_REGISTRO[p.registros[e.chamadaId]!] : '—' }}
                </td>
                <td>{{ p.presencas }}</td>
                <td>{{ p.faltas }}</td>
                <td>{{ p.justificadas }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>

    <div
      v-else
      class="cartao"
    >
      <p class="campo__dica">
        Participantes com {{ LIMITE_FALTAS_SEGUIDAS }} ou mais faltas seguidas sem justificativa nas últimas chamadas da turma (RN18). Falta justificada e presença interrompem a sequência.
      </p>
      <div
        v-if="carregandoSinalizados"
        class="vazio"
      >
        Carregando...
      </div>
      <p
        v-else-if="erroSinalizados"
        class="aviso aviso--erro"
      >
        Não foi possível consultar os participantes sinalizados.
      </p>
      <div
        v-else-if="!sinalizados?.length"
        class="vazio"
      >
        Nenhum participante atingiu o limite de faltas.
      </div>
      <table
        v-else
        class="tabela"
      >
        <thead>
          <tr>
            <th>Participante</th>
            <th>Turma</th>
            <th>Telefone da família</th>
            <th>Faltas seguidas</th>
            <th>Última falta</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="s in sinalizados"
            :key="`${s.participanteId}-${s.turmaId}`"
          >
            <td><strong>{{ s.nome }}</strong></td>
            <td>{{ s.atividade }}</td>
            <td>{{ s.telefone ?? 'Sem telefone' }}</td>
            <td>{{ s.faltasSeguidas }}</td>
            <td>{{ formatarData(s.ultimaFalta) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.abas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.cartao {
  padding: 20px 24px;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
  margin-bottom: 1rem;
}
.filtros .campo {
  min-width: 160px;
}
.secao-titulo {
  margin-top: 1.25rem;
}
.tabela-rolagem {
  overflow-x: auto;
}
</style>
