<script setup lang="ts">
import type {
  FamiliaResposta,
  ParticipanteResposta,
  SolicitacaoExclusaoResposta,
} from '~/types/contratos'
import {
  PRAZO_RESPOSTA_DIAS,
  proximasEtapas,
  respondida,
  ROTULOS_ETAPA,
  ROTULOS_PRAZO,
  situacaoDoPrazo,
  type EtapaExclusao,
} from '~/utils/exclusao'
import { formatarData } from '~/utils/formato'
import { dataHojeBrasilia } from '~/utils/frequencias'
import { mensagemErro } from '~/utils/http'

definePageMeta({
  middleware: 'coordenacao',
})

const hoje = dataHojeBrasilia()

const { data: solicitacoes, error: erroLista, refresh } = await useFetch<SolicitacaoExclusaoResposta[]>('/api/solicitacoes-exclusao')
const { data: participantes } = await useFetch<ParticipanteResposta[]>('/api/participantes', { query: { situacao: 'todos' }, lazy: true })
const { data: familias } = await useFetch<FamiliaResposta[]>('/api/familias', { query: { situacao: 'todas' }, lazy: true })

const sucesso = ref('')

const novo = reactive({ tipo: 'familia' as 'familia' | 'participante', cadastroId: '', recebidaEm: hoje, motivo: '' })
const erroNovo = ref('')
const registrando = ref(false)

const cadastros = computed(() => novo.tipo === 'familia'
  ? (familias.value ?? []).map(f => ({ id: f.id, nome: f.nomeResponsavel }))
  : (participantes.value ?? []).map(p => ({ id: p.id, nome: p.nome })))

watch(() => novo.tipo, () => {
  novo.cadastroId = ''
})

async function registrar() {
  erroNovo.value = ''
  sucesso.value = ''
  registrando.value = true
  try {
    const criada = await $fetch<SolicitacaoExclusaoResposta>('/api/solicitacoes-exclusao', { method: 'POST', body: { ...novo } })
    sucesso.value = `Solicitação de ${criada.titularNome} registrada. Prazo de resposta: ${formatarData(criada.prazoResposta)}.`
    Object.assign(novo, { cadastroId: '', recebidaEm: hoje, motivo: '' })
    await refresh()
  }
  catch (falha) {
    erroNovo.value = mensagemErro(falha)
  }
  finally {
    registrando.value = false
  }
}

type Acao = { etapa: EtapaExclusao | '', data: string, justificativa: string, aviso: string, erro: string, enviando: boolean }
const acoes = reactive<Record<string, Acao>>({})

function acaoDe(id: string): Acao {
  acoes[id] ??= { etapa: '', data: hoje, justificativa: '', aviso: hoje, erro: '', enviando: false }
  return acoes[id]
}

async function enviar(s: SolicitacaoExclusaoResposta, caminho: 'etapa' | 'aviso') {
  const acao = acaoDe(s.id)
  acao.erro = ''
  sucesso.value = ''
  acao.enviando = true
  try {
    const body = caminho === 'etapa'
      ? { etapa: acao.etapa, data: acao.data, justificativa: acao.justificativa }
      : { data: acao.aviso }
    await $fetch(`/api/solicitacoes-exclusao/${s.id}/${caminho}`, { method: 'POST', body })
    sucesso.value = caminho === 'etapa'
      ? `Solicitação de ${s.titularNome}: etapa "${ROTULOS_ETAPA[acao.etapa as EtapaExclusao]}" registrada.`
      : `Aviso a ${s.titularNome} registrado.`
    Object.assign(acao, { etapa: '', data: hoje, justificativa: '', aviso: hoje })
    await refresh()
  }
  catch (falha) {
    acao.erro = mensagemErro(falha)
  }
  finally {
    acao.enviando = false
  }
}

const CLASSE_PRAZO = {
  no_prazo: '',
  atrasada: 'etiqueta--erro',
  avisado_no_prazo: 'etiqueta--sucesso',
  avisado_fora_do_prazo: 'etiqueta--erro',
} as const
</script>

<template>
  <div>
    <CabecalhoPagina
      titulo="Solicitações de exclusão"
      :descricao="`Pedidos de exclusão de dados do titular, com etapas datadas e resposta em até ${PRAZO_RESPOSTA_DIAS} dias (RF43, RNF13)`"
    />

    <div
      v-if="sucesso"
      class="aviso aviso--sucesso"
      role="status"
    >
      {{ sucesso }}
    </div>

    <div class="cartao">
      <h3 class="secao-titulo">
        Registrar solicitação
      </h3>
      <form
        class="filtros"
        @submit.prevent="registrar"
      >
        <div class="campo">
          <label for="e-tipo">Titular é</label>
          <select
            id="e-tipo"
            v-model="novo.tipo"
          >
            <option value="familia">
              Família
            </option>
            <option value="participante">
              Participante
            </option>
          </select>
        </div>
        <div class="campo campo--largo">
          <label for="e-cadastro">{{ novo.tipo === 'familia' ? 'Família' : 'Participante' }} *</label>
          <select
            id="e-cadastro"
            v-model="novo.cadastroId"
            required
          >
            <option value="">
              Selecione...
            </option>
            <option
              v-for="c in cadastros"
              :key="c.id"
              :value="c.id"
            >
              {{ c.nome }}
            </option>
          </select>
        </div>
        <div class="campo">
          <label for="e-recebida">Recebida em *</label>
          <input
            id="e-recebida"
            v-model="novo.recebidaEm"
            type="date"
            :max="hoje"
            required
          >
        </div>
        <div class="campo campo--largo">
          <label for="e-motivo">Motivo informado</label>
          <input
            id="e-motivo"
            v-model="novo.motivo"
            type="text"
            maxlength="500"
          >
        </div>
        <button
          type="submit"
          class="botao botao--primario"
          :disabled="registrando"
        >
          {{ registrando ? 'Registrando...' : 'Registrar' }}
        </button>
      </form>
      <p
        v-if="erroNovo"
        class="campo__erro"
      >
        {{ erroNovo }}
      </p>
      <p class="campo__dica">
        Mudar a etapa não apaga dados. Quando a solicitação for atendida, peça à equipe de desenvolvimento a exclusão dos dados do titular no banco, como prevê o RNF13.
      </p>
    </div>

    <div class="cartao">
      <h3 class="secao-titulo">
        Solicitações
      </h3>
      <p
        v-if="erroLista"
        class="aviso aviso--erro"
      >
        Não foi possível consultar as solicitações.
      </p>
      <div
        v-else-if="!solicitacoes?.length"
        class="vazio"
      >
        Nenhuma solicitação de exclusão registrada.
      </div>
      <article
        v-for="s in solicitacoes"
        v-else
        :key="s.id"
        class="solicitacao"
      >
        <header class="solicitacao__topo">
          <div>
            <strong>{{ s.titularNome }}</strong>
            <span class="campo__dica">
              {{ s.tipoTitular === 'familia' ? 'Família' : s.tipoTitular === 'participante' ? 'Participante' : 'Cadastro já excluído' }}
            </span>
          </div>
          <div class="solicitacao__selos">
            <span class="etiqueta etiqueta--forte">{{ ROTULOS_ETAPA[s.etapa] }}</span>
            <span
              class="etiqueta"
              :class="CLASSE_PRAZO[situacaoDoPrazo(s, hoje)]"
            >{{ ROTULOS_PRAZO[situacaoDoPrazo(s, hoje)] }}</span>
          </div>
        </header>
        <p>
          Recebida em {{ formatarData(s.recebidaEm) }} · responder até {{ formatarData(s.prazoResposta) }}
          <template v-if="s.titularAvisadoEm">
            · titular avisado em {{ formatarData(s.titularAvisadoEm) }}
          </template>
        </p>
        <p v-if="s.motivo">
          <strong>Motivo:</strong> {{ s.motivo }}
        </p>
        <ol class="solicitacao__etapas">
          <li
            v-for="(e, i) in s.etapas"
            :key="i"
          >
            {{ formatarData(e.data) }}: {{ ROTULOS_ETAPA[e.etapa] }}<template v-if="e.justificativa">
              ({{ e.justificativa }})
            </template>
          </li>
        </ol>

        <form
          v-if="!respondida(s.etapa)"
          class="filtros"
          @submit.prevent="enviar(s, 'etapa')"
        >
          <div class="campo">
            <label :for="`etapa-${s.id}`">Nova etapa</label>
            <select
              :id="`etapa-${s.id}`"
              v-model="acaoDe(s.id).etapa"
              required
            >
              <option value="">
                Selecione...
              </option>
              <option
                v-for="p in proximasEtapas(s.etapa)"
                :key="p"
                :value="p"
              >
                {{ ROTULOS_ETAPA[p] }}
              </option>
            </select>
          </div>
          <div class="campo">
            <label :for="`data-${s.id}`">Data</label>
            <input
              :id="`data-${s.id}`"
              v-model="acaoDe(s.id).data"
              type="date"
              :min="s.etapaEm"
              :max="hoje"
              required
            >
          </div>
          <div
            v-if="acaoDe(s.id).etapa === 'negada'"
            class="campo campo--largo"
          >
            <label :for="`just-${s.id}`">Justificativa *</label>
            <input
              :id="`just-${s.id}`"
              v-model="acaoDe(s.id).justificativa"
              type="text"
              maxlength="500"
              required
            >
          </div>
          <button
            type="submit"
            class="botao botao--secundario botao--pequeno"
            :disabled="acaoDe(s.id).enviando"
          >
            Registrar etapa
          </button>
        </form>
        <form
          v-else-if="!s.titularAvisadoEm"
          class="filtros"
          @submit.prevent="enviar(s, 'aviso')"
        >
          <div class="campo">
            <label :for="`aviso-${s.id}`">Titular avisado em</label>
            <input
              :id="`aviso-${s.id}`"
              v-model="acaoDe(s.id).aviso"
              type="date"
              :min="s.etapaEm"
              :max="hoje"
              required
            >
          </div>
          <button
            type="submit"
            class="botao botao--secundario botao--pequeno"
            :disabled="acaoDe(s.id).enviando"
          >
            Registrar aviso
          </button>
        </form>
        <p
          v-if="acoes[s.id]?.erro"
          class="campo__erro"
        >
          {{ acoes[s.id]?.erro }}
        </p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.cartao {
  padding: 20px 24px;
  margin-bottom: 1rem;
}
.secao-titulo {
  margin-top: 0;
}
.filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
  margin: 0.5rem 0;
}
.filtros .campo {
  min-width: 160px;
}
.filtros .campo--largo {
  min-width: 240px;
  flex: 1 1 240px;
}
.solicitacao {
  border-top: 1px solid var(--borda, #e5e5e5);
  padding: 14px 0;
}
.solicitacao p {
  margin: 4px 0;
}
.solicitacao__topo {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
}
.solicitacao__topo .campo__dica {
  margin-left: 0.5rem;
}
.solicitacao__selos {
  display: flex;
  gap: 0.4rem;
}
.solicitacao__etapas {
  margin: 6px 0;
  padding-left: 1.25rem;
}
</style>
