<script setup lang="ts">
import type { PainelIndicadores } from '~/types/contratos'
import type { UnidadeMedida } from '~/utils/doacoes'
import { descreverPeriodo } from '~/utils/exportacao'
import { abreviarUnidade, formatarData, formatarNumero } from '~/utils/formato'
import { dataHojeBrasilia } from '~/utils/frequencias'
import { mensagemErro } from '~/utils/http'
import { periodoDoMes } from '~/utils/indicadores'
import { LIMITE_FALTAS_SEGUIDAS } from '~/utils/relatorios'

definePageMeta({
  middleware: 'coordenacao',
})

const periodo = reactive(periodoDoMes(dataHojeBrasilia()))
const painel = ref<PainelIndicadores | null>(null)
const erro = ref('')
const carregando = ref(false)

async function consultar() {
  erro.value = ''
  carregando.value = true
  try {
    painel.value = await $fetch<PainelIndicadores>('/api/relatorios/painel', { query: { ...periodo } })
  }
  catch (falha) {
    painel.value = null
    erro.value = mensagemErro(falha)
  }
  finally {
    carregando.value = false
  }
}

onMounted(consultar)

function unidade(valor: string) {
  return abreviarUnidade(valor as UnidadeMedida)
}
</script>

<template>
  <div>
    <CabecalhoPagina
      titulo="Indicadores"
      descricao="Famílias atendidas, participantes ativos, itens recebidos e distribuídos e participantes sinalizados (RF37)"
    />

    <div class="cartao">
      <form
        class="filtros"
        @submit.prevent="consultar"
      >
        <div class="campo">
          <label for="p-inicio">De *</label>
          <input
            id="p-inicio"
            v-model="periodo.inicio"
            type="date"
            required
          >
        </div>
        <div class="campo">
          <label for="p-fim">Até *</label>
          <input
            id="p-fim"
            v-model="periodo.fim"
            type="date"
            required
          >
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="carregando"
        >
          {{ carregando ? 'Consultando...' : 'Atualizar' }}
        </button>
      </form>
      <p
        v-if="erro"
        class="aviso aviso--erro"
      >
        {{ erro }}
      </p>
    </div>

    <template v-if="painel && !erro">
      <p class="periodo">
        Período: <strong>{{ descreverPeriodo(painel.inicio, painel.fim) }}</strong>
      </p>

      <div class="numeros">
        <div class="cartao numero">
          <span class="numero__valor">{{ painel.familiasAtendidas }}</span>
          <span class="numero__rotulo">famílias atendidas</span>
          <span class="campo__dica">{{ painel.atendimentos }} {{ painel.atendimentos === 1 ? 'atendimento' : 'atendimentos' }} no período</span>
        </div>
        <div class="cartao numero">
          <span class="numero__valor">{{ painel.participantesAtivos }}</span>
          <span class="numero__rotulo">participantes ativos</span>
          <span class="campo__dica">cadastrados como ativos hoje</span>
        </div>
        <div class="cartao numero">
          <span class="numero__valor">{{ painel.sinalizados.length }}</span>
          <span class="numero__rotulo">participantes sinalizados</span>
          <span class="campo__dica">{{ LIMITE_FALTAS_SEGUIDAS }} faltas seguidas sem justificativa</span>
        </div>
      </div>
      <p class="campo__dica">
        Família atendida: {{ painel.criterio }}.
      </p>

      <div class="colunas">
        <section class="cartao">
          <h3 class="secao-titulo">
            Itens recebidos
          </h3>
          <div
            v-if="!painel.itensRecebidos.length"
            class="vazio"
          >
            Nenhum item recebido no período.
          </div>
          <table
            v-else
            class="tabela"
          >
            <tbody>
              <tr
                v-for="t in painel.itensRecebidos"
                :key="t.categoriaId"
              >
                <td>{{ t.categoria }}</td>
                <td>{{ formatarNumero(t.quantidade) }} {{ unidade(t.unidade) }}</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section class="cartao">
          <h3 class="secao-titulo">
            Itens distribuídos
          </h3>
          <div
            v-if="!painel.itensDistribuidos.length"
            class="vazio"
          >
            Nenhum item distribuído no período.
          </div>
          <table
            v-else
            class="tabela"
          >
            <tbody>
              <tr
                v-for="t in painel.itensDistribuidos"
                :key="t.categoriaId"
              >
                <td>{{ t.categoria }}</td>
                <td>{{ formatarNumero(t.quantidade) }} {{ unidade(t.unidade) }}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

      <section class="cartao">
        <h3 class="secao-titulo">
          Participantes sinalizados
        </h3>
        <div
          v-if="!painel.sinalizados.length"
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
              <th>Última falta</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="s in painel.sinalizados"
              :key="`${s.participanteId}-${s.turmaId}`"
            >
              <td><strong>{{ s.nome }}</strong></td>
              <td>{{ s.atividade }}</td>
              <td>{{ s.telefone ?? 'Sem telefone' }}</td>
              <td>{{ formatarData(s.ultimaFalta) }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </template>
  </div>
</template>

<style scoped>
.cartao {
  padding: 20px 24px;
  margin-bottom: 1rem;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
}
.filtros .campo {
  min-width: 160px;
}
.periodo {
  margin: 0 0 0.75rem;
}
.numeros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
.numero {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 0;
}
.numero__valor {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
}
.numero__rotulo {
  font-weight: 600;
}
.colunas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}
.colunas .cartao {
  margin-bottom: 0;
}
.colunas + .cartao {
  margin-top: 1rem;
}
.secao-titulo {
  margin-top: 0;
}
</style>
