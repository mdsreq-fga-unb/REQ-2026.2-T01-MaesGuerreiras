<script setup lang="ts">
import type {
  CategoriaResposta,
  DoadorResposta,
  FamiliaResposta,
  ParticipanteSinalizado,
  RelatorioDoacoesDistribuidas,
  RelatorioDoacoesRecebidas,
  RelatorioFamiliasAtendidas,
  RelatorioFrequenciaTurma,
  TurmaResposta,
} from '~/types/contratos'
import type { UnidadeMedida } from '~/utils/doacoes'
import {
  descreverPeriodo,
  tabelaDoacoesDistribuidas,
  tabelaDoacoesRecebidas,
  tabelaFamiliasAtendidas,
  tabelaFrequencia,
  tabelaSinalizados,
  type FiltroAplicado,
} from '~/utils/exportacao'
import { abreviarUnidade, formatarData, formatarNumero } from '~/utils/formato'
import { mensagemErro } from '~/utils/http'
import { LIMITE_FALTAS_SEGUIDAS } from '~/utils/relatorios'

definePageMeta({
  middleware: 'coordenacao',
})

type Aba = 'doacoes' | 'distribuidas' | 'familias' | 'frequencia' | 'sinalizados'
const ABAS: Array<{ id: Aba, rotulo: string }> = [
  { id: 'doacoes', rotulo: 'Doações recebidas' },
  { id: 'distribuidas', rotulo: 'Doações distribuídas' },
  { id: 'familias', rotulo: 'Famílias atendidas' },
  { id: 'frequencia', rotulo: 'Frequência por turma' },
  { id: 'sinalizados', rotulo: 'Participantes sinalizados' },
]
const aba = ref<Aba>('doacoes')

const { data: categorias } = await useFetch<CategoriaResposta[]>('/api/categorias', { lazy: true })
const { data: doadores } = await useFetch<DoadorResposta[]>('/api/doadores', { lazy: true })
const { data: familias } = await useFetch<FamiliaResposta[]>('/api/familias', { query: { situacao: 'todas' }, lazy: true })
const { data: turmas } = await useFetch<TurmaResposta[]>('/api/turmas', { lazy: true })
const { data: sinalizados, error: erroSinalizados, pending: carregandoSinalizados } = await useFetch<ParticipanteSinalizado[]>('/api/relatorios/sinalizados', { lazy: true })
const sinalizadosConsultadosEm = new Date().toISOString()

function nomeDe<T extends { id: string }>(lista: T[] | null | undefined, id: string, campo: (item: T) => string, padrao: string) {
  if (!id) return padrao
  const item = lista?.find(i => i.id === id)
  return item ? campo(item) : padrao
}

type Gerado<T> = { dados: T, filtros: FiltroAplicado[], geradoEm: string }

const filtroDoacoes = reactive({ inicio: '', fim: '', categoriaId: '', doadorId: '' })
const relatorioDoacoes = ref<Gerado<RelatorioDoacoesRecebidas> | null>(null)
const erroDoacoes = ref('')
const gerandoDoacoes = ref(false)

async function gerarDoacoes() {
  erroDoacoes.value = ''
  gerandoDoacoes.value = true
  const filtros: FiltroAplicado[] = [
    { rotulo: 'Período', valor: descreverPeriodo(filtroDoacoes.inicio, filtroDoacoes.fim) },
    { rotulo: 'Categoria', valor: nomeDe(categorias.value, filtroDoacoes.categoriaId, c => c.nome, 'Todas') },
    { rotulo: 'Doador', valor: nomeDe(doadores.value, filtroDoacoes.doadorId, d => d.nome, 'Todos') },
  ]
  try {
    const dados = await $fetch<RelatorioDoacoesRecebidas>('/api/relatorios/doacoes-recebidas', {
      query: Object.fromEntries(Object.entries(filtroDoacoes).filter(([, valor]) => valor)),
    })
    relatorioDoacoes.value = { dados, filtros, geradoEm: new Date().toISOString() }
  }
  catch (falha) {
    relatorioDoacoes.value = null
    erroDoacoes.value = mensagemErro(falha)
  }
  finally {
    gerandoDoacoes.value = false
  }
}

const filtroDistribuidas = reactive({ inicio: '', fim: '', categoriaId: '', familiaId: '' })
const relatorioDistribuidas = ref<Gerado<RelatorioDoacoesDistribuidas> | null>(null)
const erroDistribuidas = ref('')
const gerandoDistribuidas = ref(false)

async function gerarDistribuidas() {
  erroDistribuidas.value = ''
  gerandoDistribuidas.value = true
  const filtros: FiltroAplicado[] = [
    { rotulo: 'Período', valor: descreverPeriodo(filtroDistribuidas.inicio, filtroDistribuidas.fim) },
    { rotulo: 'Categoria', valor: nomeDe(categorias.value, filtroDistribuidas.categoriaId, c => c.nome, 'Todas') },
    { rotulo: 'Família', valor: nomeDe(familias.value, filtroDistribuidas.familiaId, f => f.nomeResponsavel, 'Todas as famílias e turmas') },
  ]
  try {
    const dados = await $fetch<RelatorioDoacoesDistribuidas>('/api/relatorios/doacoes-distribuidas', {
      query: Object.fromEntries(Object.entries(filtroDistribuidas).filter(([, valor]) => valor)),
    })
    relatorioDistribuidas.value = { dados, filtros, geradoEm: new Date().toISOString() }
  }
  catch (falha) {
    relatorioDistribuidas.value = null
    erroDistribuidas.value = mensagemErro(falha)
  }
  finally {
    gerandoDistribuidas.value = false
  }
}

const filtroFamilias = reactive({ inicio: '', fim: '' })
const relatorioFamilias = ref<Gerado<RelatorioFamiliasAtendidas> | null>(null)
const erroFamilias = ref('')
const gerandoFamilias = ref(false)

async function gerarFamilias() {
  erroFamilias.value = ''
  gerandoFamilias.value = true
  try {
    const dados = await $fetch<RelatorioFamiliasAtendidas>('/api/relatorios/familias-atendidas', {
      query: Object.fromEntries(Object.entries(filtroFamilias).filter(([, valor]) => valor)),
    })
    const filtros: FiltroAplicado[] = [
      { rotulo: 'Período', valor: descreverPeriodo(filtroFamilias.inicio, filtroFamilias.fim) },
      { rotulo: 'Família atendida', valor: dados.criterio },
    ]
    relatorioFamilias.value = { dados, filtros, geradoEm: new Date().toISOString() }
  }
  catch (falha) {
    relatorioFamilias.value = null
    erroFamilias.value = mensagemErro(falha)
  }
  finally {
    gerandoFamilias.value = false
  }
}

const filtroFrequencia = reactive({ turmaId: '', recorte: 'periodo' as 'periodo' | 'encontro', inicio: '', fim: '', encontro: '' })
const relatorioFrequencia = ref<Gerado<RelatorioFrequenciaTurma> | null>(null)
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
  const filtros: FiltroAplicado[] = [
    { rotulo: 'Turma', valor: nomeDe(turmas.value, filtroFrequencia.turmaId, t => t.atividade, '—') },
    { rotulo: porEncontro ? 'Encontro' : 'Período', valor: descreverPeriodo(inicio, fim) },
  ]
  try {
    const dados = await $fetch<RelatorioFrequenciaTurma>('/api/relatorios/frequencia-turma', { query })
    relatorioFrequencia.value = { dados, filtros, geradoEm: new Date().toISOString() }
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
      descricao="Doações recebidas e distribuídas, famílias atendidas, frequência por turma e participantes sinalizados, com exportação em CSV e PDF (RF32 a RF36, RF38)"
    />

    <div
      class="abas nao-imprimir"
      role="tablist"
    >
      <button
        v-for="a in ABAS"
        :key="a.id"
        type="button"
        role="tab"
        :aria-selected="aba === a.id"
        class="botao botao--pequeno"
        :class="aba === a.id ? 'botao--primario' : 'botao--secundario'"
        @click="aba = a.id"
      >
        {{ a.rotulo }}{{ a.id === 'sinalizados' && sinalizados?.length ? ` (${sinalizados.length})` : '' }}
      </button>
    </div>

    <div
      v-if="aba === 'doacoes'"
      class="cartao"
    >
      <form
        class="filtros nao-imprimir"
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
          v-if="!relatorioDoacoes.dados.itens.length"
          class="vazio"
        >
          Nenhum recebimento encontrado para os filtros escolhidos.
        </div>
        <template v-else>
          <ExportarRelatorio
            :tabela="tabelaDoacoesRecebidas(relatorioDoacoes.dados, relatorioDoacoes.filtros)"
            :gerado-em="relatorioDoacoes.geradoEm"
          />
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
                v-for="t in relatorioDoacoes.dados.totais"
                :key="t.categoriaId"
              >
                <td>{{ t.categoria }}</td>
                <td>{{ formatarNumero(t.quantidade) }} {{ unidade(t.unidade) }}</td>
              </tr>
            </tbody>
          </table>

          <h3 class="secao-titulo">
            Recebimentos ({{ relatorioDoacoes.dados.itens.length }})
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
                v-for="i in relatorioDoacoes.dados.itens"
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
      v-else-if="aba === 'distribuidas'"
      class="cartao"
    >
      <form
        class="filtros nao-imprimir"
        @submit.prevent="gerarDistribuidas"
      >
        <div class="campo">
          <label for="s-inicio">De</label>
          <input
            id="s-inicio"
            v-model="filtroDistribuidas.inicio"
            type="date"
          >
        </div>
        <div class="campo">
          <label for="s-fim">Até</label>
          <input
            id="s-fim"
            v-model="filtroDistribuidas.fim"
            type="date"
          >
        </div>
        <div class="campo">
          <label for="s-categoria">Categoria</label>
          <select
            id="s-categoria"
            v-model="filtroDistribuidas.categoriaId"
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
          <label for="s-familia">Família</label>
          <select
            id="s-familia"
            v-model="filtroDistribuidas.familiaId"
          >
            <option value="">
              Todas as famílias e turmas
            </option>
            <option
              v-for="f in familias"
              :key="f.id"
              :value="f.id"
            >
              {{ f.nomeResponsavel }}{{ f.situacao === 'inativa' ? ' (inativa)' : '' }}
            </option>
          </select>
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="gerandoDistribuidas"
        >
          {{ gerandoDistribuidas ? 'Gerando...' : 'Gerar relatório' }}
        </button>
      </form>

      <p
        v-if="erroDistribuidas"
        class="aviso aviso--erro"
      >
        {{ erroDistribuidas }}
      </p>
      <template v-else-if="relatorioDistribuidas">
        <div
          v-if="!relatorioDistribuidas.dados.itens.length"
          class="vazio"
        >
          Nenhuma destinação encontrada para os filtros escolhidos.
        </div>
        <template v-else>
          <ExportarRelatorio
            :tabela="tabelaDoacoesDistribuidas(relatorioDistribuidas.dados, relatorioDistribuidas.filtros)"
            :gerado-em="relatorioDistribuidas.geradoEm"
          />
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
                v-for="t in relatorioDistribuidas.dados.totais"
                :key="t.categoriaId"
              >
                <td>{{ t.categoria }}</td>
                <td>{{ formatarNumero(t.quantidade) }} {{ unidade(t.unidade) }}</td>
              </tr>
            </tbody>
          </table>

          <h3 class="secao-titulo">
            Destinações ({{ relatorioDistribuidas.dados.itens.length }})
          </h3>
          <table class="tabela">
            <thead>
              <tr>
                <th>Data</th>
                <th>Categoria</th>
                <th>Destino</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="i in relatorioDistribuidas.dados.itens"
                :key="i.id"
              >
                <td>{{ formatarData(i.data) }}</td>
                <td>{{ i.categoria }}</td>
                <td>{{ i.destinoTipo === 'familia' ? 'Família' : 'Turma' }}: {{ i.destino }}</td>
                <td>{{ formatarNumero(i.quantidade) }} {{ unidade(i.unidade) }}</td>
              </tr>
            </tbody>
          </table>
        </template>
      </template>
    </div>

    <div
      v-else-if="aba === 'familias'"
      class="cartao"
    >
      <form
        class="filtros nao-imprimir"
        @submit.prevent="gerarFamilias"
      >
        <div class="campo">
          <label for="a-inicio">De</label>
          <input
            id="a-inicio"
            v-model="filtroFamilias.inicio"
            type="date"
          >
        </div>
        <div class="campo">
          <label for="a-fim">Até</label>
          <input
            id="a-fim"
            v-model="filtroFamilias.fim"
            type="date"
          >
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="gerandoFamilias"
        >
          {{ gerandoFamilias ? 'Gerando...' : 'Gerar relatório' }}
        </button>
      </form>

      <p
        v-if="erroFamilias"
        class="aviso aviso--erro"
      >
        {{ erroFamilias }}
      </p>
      <template v-else-if="relatorioFamilias">
        <p class="campo__dica">
          Conta como atendida a família que {{ relatorioFamilias.dados.criterio }}. O cadastro sozinho não conta, e famílias inativadas continuam nos períodos em que foram atendidas.
        </p>
        <div
          v-if="!relatorioFamilias.dados.familias.length"
          class="vazio"
        >
          Nenhuma família atendida no período escolhido.
        </div>
        <template v-else>
          <ExportarRelatorio
            :tabela="tabelaFamiliasAtendidas(relatorioFamilias.dados, relatorioFamilias.filtros)"
            :gerado-em="relatorioFamilias.geradoEm"
          />
          <h3 class="secao-titulo">
            Famílias atendidas ({{ relatorioFamilias.dados.familias.length }})
          </h3>
          <table class="tabela">
            <thead>
              <tr>
                <th>Responsável</th>
                <th>Telefone</th>
                <th>Doações recebidas</th>
                <th>Presenças</th>
                <th>Primeiro atendimento</th>
                <th>Último atendimento</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="f in relatorioFamilias.dados.familias"
                :key="f.familiaId"
              >
                <td>{{ f.nome }}{{ f.situacao === 'inativa' ? ' (inativa)' : '' }}</td>
                <td>{{ f.telefone || '—' }}</td>
                <td>{{ f.doacoes }}</td>
                <td>{{ f.presencas }}</td>
                <td>{{ formatarData(f.primeiroAtendimento) }}</td>
                <td>{{ formatarData(f.ultimoAtendimento) }}</td>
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
        class="filtros nao-imprimir"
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
          v-if="!relatorioFrequencia.dados.participantes.length"
          class="vazio"
        >
          Nenhum registro de frequência para esta turma no recorte escolhido.
        </div>
        <template v-else>
          <ExportarRelatorio
            :tabela="tabelaFrequencia(relatorioFrequencia.dados, relatorioFrequencia.filtros)"
            :gerado-em="relatorioFrequencia.geradoEm"
          />
          <div class="tabela-rolagem">
            <p class="campo__dica">
              P = presente · F = falta · FJ = falta justificada · — = sem registro no encontro
            </p>
            <table class="tabela">
              <thead>
                <tr>
                  <th>Participante</th>
                  <th
                    v-for="e in relatorioFrequencia.dados.encontros"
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
                  v-for="p in relatorioFrequencia.dados.participantes"
                  :key="p.id"
                >
                  <td>{{ p.nome }}</td>
                  <td
                    v-for="e in relatorioFrequencia.dados.encontros"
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
      <template v-else>
        <ExportarRelatorio
          :tabela="tabelaSinalizados(sinalizados, [{ rotulo: 'Critério', valor: `${LIMITE_FALTAS_SEGUIDAS} ou mais faltas seguidas sem justificativa` }])"
          :gerado-em="sinalizadosConsultadosEm"
        />
        <table class="tabela">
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
      </template>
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

<style>
@media print {
  @page {
    size: A4 landscape;
    margin: 12mm;
  }
}
</style>
