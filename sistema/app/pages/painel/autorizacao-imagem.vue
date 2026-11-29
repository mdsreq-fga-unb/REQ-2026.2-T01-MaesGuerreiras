<script setup lang="ts">
import type { ConsentimentoResposta } from '~/types/contratos'
import { ROTULOS_SITUACAO_MEIO, situacaoImagemPorMeio, type SituacaoMeio } from '~/utils/consentimentos'
import { formatarData } from '~/utils/formato'

// Protótipo: "Autorização de imagem" e "Autorização de imagem · revogada" (RF45, RF42, RN19).
// Só consulta: o registro e a revogação ficam na tela de consentimentos (RF42).
const { data: registros, error, pending, refresh } = await useFetch<ConsentimentoResposta[]>('/api/consentimentos', { lazy: true })

const route = useRoute()
const busca = ref('')
const titularId = ref(typeof route.query.titular === 'string' ? route.query.titular : '')

const titulares = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return [...(registros.value ?? [])]
    .filter(item => item.nome.toLowerCase().includes(termo))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
})

const selecionado = computed(() => (registros.value ?? []).find(item => item.titularId === titularId.value) ?? null)
const situacoes = computed(() => (selecionado.value ? situacaoImagemPorMeio(selecionado.value.imagem) : []))
const algumAutorizado = computed(() => situacoes.value.some(item => item.situacao === 'autorizado'))

const PAPEL: Record<string, string> = { titular: 'titular', responsavel_legal: 'responsável legal' }

const CLASSE: Record<SituacaoMeio, string> = {
  autorizado: 'etiqueta--sucesso',
  nao_autorizado: '',
  recusado: 'etiqueta--erro',
  revogado: 'etiqueta--erro',
  sem_registro: '',
}

function detalhe(situacao: SituacaoMeio, registradoEm: string | null): string {
  const data = registradoEm ? formatarData(registradoEm) : ''
  switch (situacao) {
    case 'autorizado': return `desde ${data}`
    case 'nao_autorizado': return `fora dos meios autorizados em ${data}`
    case 'recusado': return `recusa registrada em ${data}`
    case 'revogado': return `revogação registrada em ${data}`
    case 'sem_registro': return 'nenhuma decisão registrada'
  }
}
</script>

<template>
  <div>
    <CabecalhoPagina
      secao="Proteção de dados"
      titulo="Autorização de imagem"
    >
      <NuxtLink
        to="/painel/consentimentos"
        class="botao"
      >
        Registrar ou revogar
      </NuxtLink>
    </CabecalhoPagina>

    <main class="pagina">
      <p class="texto-2">
        Antes de publicar foto ou vídeo de alguém, confira aqui onde a imagem pode aparecer.
      </p>

      <section
        v-if="pending"
        class="cartao estado"
        aria-busy="true"
      >
        <span class="texto-2">Carregando as autorizações…</span>
      </section>

      <section
        v-else-if="error"
        role="alert"
        class="alerta alerta--erro estado-erro"
      >
        <div>
          <strong>Não foi possível carregar as autorizações</strong>
          <span>Confira a internet do celular e tente de novo.</span>
        </div>
        <button
          type="button"
          class="botao"
          @click="refresh()"
        >
          Tentar de novo
        </button>
      </section>

      <section
        v-else-if="!registros?.length"
        class="cartao estado"
      >
        <strong>Nenhum consentimento registrado ainda</strong>
        <p class="texto-2">
          Sem registro, a imagem de ninguém pode ser publicada.
        </p>
      </section>

      <template v-else>
        <section class="cartao cartao__corpo">
          <div class="campos-lado">
            <label class="campo">
              Buscar pessoa
              <input
                v-model="busca"
                type="search"
                placeholder="Nome do titular ou responsável"
              >
            </label>
            <label class="campo">
              Pessoa
              <select v-model="titularId">
                <option
                  disabled
                  value=""
                >
                  Escolha a pessoa
                </option>
                <option
                  v-for="item in titulares"
                  :key="item.titularId"
                  :value="item.titularId"
                >
                  {{ item.nome }} · {{ PAPEL[item.papel] ?? item.papel }}
                </option>
              </select>
            </label>
          </div>
          <p
            v-if="!titulares.length"
            class="tabela__vazio"
          >
            Nenhuma pessoa com esse nome.
          </p>
        </section>

        <section
          v-if="selecionado"
          class="cartao"
        >
          <div class="cartao__barra">
            <strong>Autorização em vigor · {{ selecionado.nome }}</strong>
          </div>
          <div class="tabela-caixa">
            <table class="tabela">
              <thead>
                <tr>
                  <th>Meio</th>
                  <th>Situação</th>
                  <th>Registro</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="item in situacoes"
                  :key="item.meio"
                >
                  <td><strong>{{ item.rotulo }}</strong></td>
                  <td>
                    <span
                      class="etiqueta"
                      :class="CLASSE[item.situacao]"
                    >{{ ROTULOS_SITUACAO_MEIO[item.situacao] }}</span>
                  </td>
                  <td class="texto-2">
                    {{ detalhe(item.situacao, item.registradoEm) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="cartao__corpo">
            <div
              v-if="algumAutorizado"
              role="note"
              class="alerta alerta--aviso"
            >
              Só divulgue a imagem nos meios marcados como autorizados.
            </div>
            <div
              v-else
              role="note"
              class="alerta alerta--erro"
            >
              A imagem desta pessoa não pode ser publicada em nenhum meio.
            </div>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>

<style scoped>
.estado {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.estado-erro {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.estado-erro div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
</style>
