<script setup lang="ts">
import type { CancelamentoResposta, InscricaoResposta, ListaEsperaResposta, ParticipanteResposta, TurmaResposta } from '~/types/contratos'
import { campoDoErro, mensagemErro } from '~/utils/http'
import { dataHojeBrasilia } from '~/utils/frequencias'
import { avisoDaListaDeEspera, encerramentoAntecipado, MOTIVOS_CANCELAMENTO, validarCancelamento } from '~/utils/turmas'

const { data: turmas, error, refresh } = await useFetch<TurmaResposta[]>('/api/turmas')
const { data: participantes } = await useFetch<ParticipanteResposta[]>('/api/participantes')

const { data: sessao } = await useFetch<{ perfil: string }>('/api/acesso/sessao')
const ehCoord = computed(() => sessao.value?.perfil === 'coordenacao')

const modo = ref<'lista' | 'nova_turma' | 'editar_turma' | 'encerrar_turma' | 'inscrever'>('lista')
const turmaId = ref<string | null>(null)
const inscritosDaTurma = ref<InscricaoResposta[]>([])
const listaEspera = ref<ListaEsperaResposta[]>([])
const enviando = ref(false)

const atividade = ref('')
const dataInicio = ref('')
const dataTermino = ref('')
const diasSemana = ref<string[]>(['segunda', 'quarta'])
const horario = ref('14:00 - 16:00')
const vagas = ref<number>(15)

const participanteIdSelecionado = ref('')

const dataEncerramento = ref('')
const motivoEncerramento = ref('')

const cancelandoId = ref<string | null>(null)
const motivo = ref('')
const detalhe = ref('')

const erroCampo = ref('')
const aviso = ref('')
const sucesso = ref('')

const turmaSelecionada = computed(() => turmas.value?.find(t => t.id === turmaId.value) ?? null)
const turmaCheia = computed(() => !!turmaSelecionada.value && inscritosDaTurma.value.length >= turmaSelecionada.value.vagas)
const turmaEncerrada = computed(() => !!turmaSelecionada.value?.encerradaEm)
const encerramentoEhAntecipado = computed(() => !!turmaSelecionada.value && !!dataEncerramento.value
  && encerramentoAntecipado(dataEncerramento.value, turmaSelecionada.value))
const vaiParaFila = computed(() => turmaCheia.value || listaEspera.value.length > 0)
const avisoDaTurma = computed(() => {
  const t = turmaSelecionada.value
  if (!ehCoord.value || !t) return null
  return avisoDaListaDeEspera({ vagas: t.vagas, totalInscritos: inscritosDaTurma.value.length, aguardando: listaEspera.value.length })
})
const turmasComAviso = computed(() => ehCoord.value
  ? (turmas.value ?? []).map(t => ({ turma: t, texto: avisoDaListaDeEspera(t) })).filter(a => a.texto)
  : [])

const participantesDisponiveis = computed(() => {
  const ocupados = new Set([
    ...inscritosDaTurma.value.map(i => i.participanteId),
    ...listaEspera.value.map(e => e.participanteId),
  ])
  return (participantes.value ?? []).filter(p => !ocupados.has(p.id))
})

function limparMensagens() {
  sucesso.value = ''
  aviso.value = ''
  erroCampo.value = ''
}

function mostrarFalha(falha: unknown) {
  if (campoDoErro(falha)) erroCampo.value = mensagemErro(falha)
  else aviso.value = mensagemErro(falha)
}

function abrirNovaTurma() {
  modo.value = 'nova_turma'
  limparMensagens()
}

function abrirEditarTurma(t: TurmaResposta) {
  turmaId.value = t.id
  atividade.value = t.atividade
  dataInicio.value = t.dataInicio
  dataTermino.value = t.dataTermino
  diasSemana.value = [...t.diasSemana]
  horario.value = t.horario
  vagas.value = t.vagas
  modo.value = 'editar_turma'
  limparMensagens()
}

function abrirEncerrarTurma(t: TurmaResposta) {
  turmaId.value = t.id
  dataEncerramento.value = dataHojeBrasilia()
  motivoEncerramento.value = ''
  modo.value = 'encerrar_turma'
  limparMensagens()
}

async function encerrarTurma() {
  if (!turmaId.value) return
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    const turma = await $fetch<TurmaResposta>(`/api/turmas/${turmaId.value}/encerrar`, {
      method: 'POST',
      body: { data: dataEncerramento.value, motivo: motivoEncerramento.value || null },
    })
    sucesso.value = `Turma de "${turma.atividade}" encerrada em ${turma.encerradaEm}.`
    cancelar()
    await refresh()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function abrirInscricao(t: TurmaResposta) {
  turmaId.value = t.id
  modo.value = 'inscrever'
  limparMensagens()
  participanteIdSelecionado.value = ''
  fecharCancelamento()
  await carregarTurma(t.id)
}

async function carregarTurma(id: string) {
  const [inscritos, espera] = await Promise.allSettled([
    $fetch<InscricaoResposta[]>(`/api/turmas/${id}/inscricoes`),
    $fetch<ListaEsperaResposta[]>(`/api/turmas/${id}/lista-espera`),
  ])
  inscritosDaTurma.value = inscritos.status === 'fulfilled' ? inscritos.value : []
  listaEspera.value = espera.status === 'fulfilled' ? espera.value : []
  if (inscritos.status === 'rejected' || espera.status === 'rejected') {
    aviso.value = 'Não foi possível carregar todos os dados da turma.'
  }
}

async function recarregar() {
  if (turmaId.value) await carregarTurma(turmaId.value)
  await refresh()
}

function cancelar() {
  modo.value = 'lista'
  atividade.value = ''
  dataInicio.value = ''
  dataTermino.value = ''
  diasSemana.value = ['segunda', 'quarta']
  horario.value = '14:00 - 16:00'
  vagas.value = 15
  turmaId.value = null
  participanteIdSelecionado.value = ''
  fecharCancelamento()
  erroCampo.value = ''
  aviso.value = ''
}

async function salvarTurma() {
  if (modo.value === 'editar_turma') await atualizarTurma()
  else await cadastrarTurma()
}

async function atualizarTurma() {
  if (!turmaId.value) return
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    const turma = await $fetch<TurmaResposta>(`/api/turmas/${turmaId.value}`, {
      method: 'PATCH',
      body: {
        dataInicio: dataInicio.value,
        dataTermino: dataTermino.value,
        diasSemana: diasSemana.value,
        horario: horario.value,
        vagas: vagas.value,
      },
    })
    const espera = avisoDaListaDeEspera(turma)
    sucesso.value = `Turma de "${turma.atividade}" atualizada.${espera ? ` ${espera}` : ''}`
    cancelar()
    await refresh()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function cadastrarTurma() {
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    await $fetch('/api/turmas', {
      method: 'POST',
      body: {
        atividade: atividade.value,
        dataInicio: dataInicio.value,
        dataTermino: dataTermino.value,
        diasSemana: diasSemana.value,
        horario: horario.value,
        vagas: vagas.value,
      },
    })
    sucesso.value = `Turma de "${atividade.value.trim()}" cadastrada com sucesso.`
    cancelar()
    await refresh()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function inscrever(participanteId: string, texto: string) {
  if (!turmaId.value) return
  limparMensagens()
  enviando.value = true
  try {
    await $fetch(`/api/turmas/${turmaId.value}/inscricoes`, { method: 'POST', body: { participanteId } })
    sucesso.value = texto
    participanteIdSelecionado.value = ''
    await recarregar()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function registrarNaFila() {
  if (!turmaId.value || !participanteIdSelecionado.value) return
  limparMensagens()
  enviando.value = true
  try {
    const registro = await $fetch<ListaEsperaResposta>(`/api/turmas/${turmaId.value}/lista-espera`, {
      method: 'POST',
      body: { participanteId: participanteIdSelecionado.value },
    })
    sucesso.value = `${registro.participante?.nome ?? 'Participante'} registrado na lista de espera, na posição ${registro.posicao}.`
    participanteIdSelecionado.value = ''
    await recarregar()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

function enviarFormulario() {
  if (!participanteIdSelecionado.value) return
  if (vaiParaFila.value) registrarNaFila()
  else inscrever(participanteIdSelecionado.value, 'Participante inscrito com sucesso!')
}

function abrirCancelamento(i: InscricaoResposta) {
  limparMensagens()
  cancelandoId.value = i.id
  motivo.value = ''
  detalhe.value = ''
}

function fecharCancelamento() {
  cancelandoId.value = null
  motivo.value = ''
  detalhe.value = ''
}

async function confirmarCancelamento(i: InscricaoResposta) {
  limparMensagens()
  const falha = validarCancelamento({ motivo: motivo.value, detalhe: detalhe.value })
  if (falha) {
    erroCampo.value = falha.mensagem
    return
  }
  enviando.value = true
  try {
    const resposta = await $fetch<CancelamentoResposta>(`/api/inscricoes/${i.id}/cancelar`, {
      method: 'POST',
      body: { motivo: motivo.value, detalhe: detalhe.value },
    })
    sucesso.value = `Inscrição de ${i.participante?.nome ?? 'participante'} cancelada. A vaga foi liberada.`
    if (resposta.aguardando && !ehCoord.value) {
      sucesso.value += ' Há participantes na lista de espera; a Coordenação confirma quem entra.'
    }
    fecharCancelamento()
    await recarregar()
  }
  catch (falha) {
    mostrarFalha(falha)
  }
  finally {
    enviando.value = false
  }
}

async function retirarDaFila(e: ListaEsperaResposta) {
  if (!window.confirm(`Retirar ${e.participante?.nome ?? 'o participante'} da lista de espera?`)) return
  limparMensagens()
  enviando.value = true
  try {
    await $fetch(`/api/lista-espera/${e.id}/retirar`, { method: 'POST' })
    sucesso.value = `${e.participante?.nome ?? 'Participante'} retirado da lista de espera.`
    await recarregar()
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
      v-if="modo !== 'lista'"
      voltar="Turmas"
      :titulo="modo === 'nova_turma' ? 'Cadastrar turma' : modo === 'editar_turma' ? `Atualizar turma — ${atividade}` : modo === 'encerrar_turma' ? `Encerrar turma — ${turmaSelecionada?.atividade}` : `Inscrições — ${turmaSelecionada?.atividade}`"
      @voltar="cancelar"
    />
    <CabecalhoPagina
      v-else
      titulo="Turmas de atividades"
      descricao="Cadastro, atualização e encerramento de turmas, inscrições e lista de espera (RF20 a RF26)"
    >
      <template
        v-if="ehCoord"
        #acoes
      >
        <button
          type="button"
          class="botao botao--primario"
          @click="abrirNovaTurma"
        >
          Nova turma
        </button>
      </template>
    </CabecalhoPagina>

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

    <div
      v-if="modo === 'nova_turma' || modo === 'editar_turma'"
      class="cartao"
    >
      <form
        class="formulario"
        @submit.prevent="salvarTurma"
      >
        <div
          v-if="modo === 'nova_turma'"
          class="campo"
        >
          <label for="t-ativ">Atividade *</label>
          <input
            id="t-ativ"
            v-model="atividade"
            type="text"
            required
            placeholder="Ex.: Oficina de Costura, Alfabetização, Capoeira"
          >
        </div>

        <div class="campo-grupo">
          <div class="campo">
            <label for="t-ini">Data de início *</label>
            <input
              id="t-ini"
              v-model="dataInicio"
              type="date"
              required
            >
          </div>
          <div class="campo">
            <label for="t-fim">Data de término (deve ser posterior) *</label>
            <input
              id="t-fim"
              v-model="dataTermino"
              type="date"
              required
            >
          </div>
        </div>

        <div class="campo">
          <label>Dias da semana dos encontros *</label>
          <div class="dias-lista">
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="segunda"
            > Seg</label>
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="terca"
            > Ter</label>
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="quarta"
            > Qua</label>
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="quinta"
            > Qui</label>
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="sexta"
            > Sex</label>
            <label><input
              v-model="diasSemana"
              type="checkbox"
              value="sabado"
            > Sáb</label>
          </div>
        </div>

        <div class="campo">
          <label for="t-horario">Horário *</label>
          <input
            id="t-horario"
            v-model="horario"
            type="text"
            required
            placeholder="14:00 - 16:00"
          >
        </div>

        <div class="campo">
          <label for="t-vagas">Quantidade de vagas *</label>
          <p
            v-if="modo === 'editar_turma' && turmaSelecionada"
            class="campo__dica"
          >
            {{ turmaSelecionada.totalInscritos }} inscrito(s). As vagas não podem ficar abaixo disso.
          </p>
          <input
            id="t-vagas"
            v-model.number="vagas"
            type="number"
            min="1"
            required
          >
        </div>

        <p
          v-if="erroCampo"
          class="campo__erro"
        >
          {{ erroCampo }}
        </p>

        <div class="formulario__acoes">
          <button
            type="button"
            class="botao botao--secundario"
            @click="cancelar"
          >
            Cancelar
          </button>
          <button
            type="submit"
            class="botao botao--primario"
            :disabled="enviando"
          >
            {{ enviando ? 'Salvando...' : modo === 'editar_turma' ? 'Salvar alterações' : 'Salvar turma' }}
          </button>
        </div>
      </form>
    </div>

    <div
      v-else-if="modo === 'encerrar_turma' && turmaSelecionada"
      class="cartao"
    >
      <form
        class="formulario"
        @submit.prevent="encerrarTurma"
      >
        <p><strong>Período previsto:</strong> {{ turmaSelecionada.dataInicio }} a {{ turmaSelecionada.dataTermino }}</p>
        <div class="campo">
          <label for="enc-data">Data do encerramento *</label>
          <input
            id="enc-data"
            v-model="dataEncerramento"
            type="date"
            required
            :min="turmaSelecionada.dataInicio"
          >
        </div>
        <div
          v-if="encerramentoEhAntecipado"
          class="campo"
        >
          <label for="enc-motivo">Motivo do encerramento antecipado *</label>
          <textarea
            id="enc-motivo"
            v-model="motivoEncerramento"
            rows="2"
            required
            maxlength="300"
          />
        </div>
        <p class="campo__dica">
          Depois de encerrada, a turma fica no histórico com os inscritos e as chamadas, mas não recebe novas inscrições, lista de espera, chamadas nem alterações. Quem estiver na lista de espera sai dela.
        </p>
        <p
          v-if="erroCampo"
          class="campo__erro"
        >
          {{ erroCampo }}
        </p>
        <div class="formulario__acoes">
          <button
            type="button"
            class="botao botao--secundario"
            @click="cancelar"
          >
            Voltar
          </button>
          <button
            type="submit"
            class="botao botao--perigo"
            :disabled="enviando"
          >
            Encerrar turma
          </button>
        </div>
      </form>
    </div>

    <div
      v-else-if="modo === 'inscrever' && turmaSelecionada"
      class="cartao"
    >
      <div class="turma-resumo">
        <p><strong>Período:</strong> {{ turmaSelecionada.dataInicio }} a {{ turmaSelecionada.dataTermino }}</p>
        <p><strong>Horário:</strong> {{ turmaSelecionada.diasSemana.join(', ') }} — {{ turmaSelecionada.horario }}</p>
        <p><strong>Ocupação de vagas:</strong> {{ inscritosDaTurma.length }} de {{ turmaSelecionada.vagas }} preenchidas</p>
      </div>

      <div
        v-if="avisoDaTurma"
        class="aviso aviso--atencao"
        role="status"
      >
        {{ avisoDaTurma }}
      </div>

      <div
        v-if="turmaEncerrada"
        class="aviso"
        role="status"
      >
        Turma encerrada em {{ turmaSelecionada.encerradaEm }}{{ turmaSelecionada.motivoEncerramento ? `. Motivo: ${turmaSelecionada.motivoEncerramento}` : '' }}. Os dados ficam disponíveis para consulta.
      </div>

      <form
        v-else
        class="formulario formulario--inline"
        @submit.prevent="enviarFormulario"
      >
        <div class="campo">
          <label for="ins-part">{{ vaiParaFila ? 'Registrar na lista de espera:' : 'Inscrever participante ativo:' }}</label>
          <select
            id="ins-part"
            v-model="participanteIdSelecionado"
            required
          >
            <option value="">
              Selecione o participante...
            </option>
            <option
              v-for="p in participantesDisponiveis"
              :key="p.id"
              :value="p.id"
            >
              {{ p.nome }}
            </option>
          </select>
        </div>

        <button
          type="submit"
          class="botao botao--primario"
          :disabled="enviando"
        >
          <template v-if="enviando">
            Enviando...
          </template>
          <template v-else>
            {{ vaiParaFila ? 'Registrar na lista de espera' : 'Inscrever na turma' }}
          </template>
        </button>
      </form>
      <p
        v-if="turmaCheia && !turmaEncerrada"
        class="campo__dica"
      >
        A turma está cheia. O participante entra no fim da lista de espera, sem ser inscrito.
      </p>
      <p
        v-else-if="vaiParaFila && !turmaEncerrada"
        class="campo__dica"
      >
        Há participantes aguardando. Novos interessados entram no fim da fila; a Coordenação confirma a inscrição pela ordem.
      </p>

      <p
        v-if="erroCampo && !cancelandoId"
        class="campo__erro"
      >
        {{ erroCampo }}
      </p>

      <h3 class="secao-titulo">
        Participantes inscritos ({{ inscritosDaTurma.length }})
      </h3>
      <div
        v-if="inscritosDaTurma.length === 0"
        class="vazio"
      >
        Nenhum participante inscrito nesta turma.
      </div>
      <ul
        v-else
        class="lista-inscritos"
      >
        <li
          v-for="i in inscritosDaTurma"
          :key="i.id"
        >
          <div class="linha">
            <span><strong>{{ i.participante?.nome ?? 'Participante' }}</strong></span>
            <span class="linha__acoes">
              <span class="texto-apagado">Inscrito em {{ i.dataInscricao }}</span>
              <button
                v-if="cancelandoId !== i.id && !turmaEncerrada"
                type="button"
                class="botao botao--pequeno botao--perigo"
                @click="abrirCancelamento(i)"
              >
                Cancelar inscrição
              </button>
            </span>
          </div>
          <form
            v-if="cancelandoId === i.id"
            class="cancelamento"
            @submit.prevent="confirmarCancelamento(i)"
          >
            <div class="campo">
              <label :for="`motivo-${i.id}`">Motivo do cancelamento *</label>
              <select
                :id="`motivo-${i.id}`"
                v-model="motivo"
                required
              >
                <option value="">
                  Selecione o motivo...
                </option>
                <option
                  v-for="m in MOTIVOS_CANCELAMENTO"
                  :key="m.valor"
                  :value="m.valor"
                >
                  {{ m.rotulo }}
                </option>
              </select>
            </div>
            <div
              v-if="motivo === 'outro'"
              class="campo"
            >
              <label :for="`detalhe-${i.id}`">Explique o motivo *</label>
              <input
                :id="`detalhe-${i.id}`"
                v-model="detalhe"
                type="text"
                required
                maxlength="300"
              >
            </div>
            <p
              v-if="erroCampo"
              class="campo__erro"
            >
              {{ erroCampo }}
            </p>
            <div class="formulario__acoes">
              <button
                type="button"
                class="botao botao--secundario"
                @click="fecharCancelamento"
              >
                Voltar
              </button>
              <button
                type="submit"
                class="botao botao--perigo"
                :disabled="enviando"
              >
                Confirmar cancelamento
              </button>
            </div>
          </form>
        </li>
      </ul>

      <h3 class="secao-titulo">
        Lista de espera ({{ listaEspera.length }})
      </h3>
      <div
        v-if="listaEspera.length === 0"
        class="vazio"
      >
        Ninguém aguardando vaga nesta turma.
      </div>
      <ol
        v-else
        class="lista-inscritos"
      >
        <li
          v-for="e in listaEspera"
          :key="e.id"
        >
          <div class="linha">
            <span><strong>{{ e.posicao }}º · {{ e.participante?.nome ?? 'Participante' }}</strong></span>
            <span class="linha__acoes">
              <span class="texto-apagado">Na fila desde {{ new Date(e.registradoEm).toLocaleDateString('pt-BR') }}</span>
              <button
                v-if="ehCoord && e.posicao === 1 && !turmaCheia"
                type="button"
                class="botao botao--pequeno botao--primario"
                :disabled="enviando"
                @click="inscrever(e.participanteId, `${e.participante?.nome ?? 'Participante'} inscrito a partir da lista de espera.`)"
              >
                Confirmar inscrição
              </button>
              <button
                type="button"
                class="botao botao--pequeno botao--secundario"
                :disabled="enviando"
                @click="retirarDaFila(e)"
              >
                Retirar
              </button>
            </span>
          </div>
        </li>
      </ol>
    </div>

    <template v-else>
      <div
        v-for="a in turmasComAviso"
        :key="a.turma.id"
        class="aviso aviso--atencao"
        role="status"
      >
        <strong>{{ a.turma.atividade }}:</strong> {{ a.texto }}
        <button
          type="button"
          class="botao botao--pequeno botao--secundario"
          @click="abrirInscricao(a.turma)"
        >
          Ver lista de espera
        </button>
      </div>

      <div class="cartao">
        <div
          v-if="error"
          class="aviso aviso--erro"
        >
          Não foi possível carregar as turmas.
        </div>
        <div
          v-else-if="turmas?.length === 0"
          class="vazio"
        >
          Nenhuma turma cadastrada.
        </div>
        <table
          v-else
          class="tabela"
        >
          <thead>
            <tr>
              <th>Atividade</th>
              <th>Período</th>
              <th>Dias / Horário</th>
              <th>Vagas</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="t in turmas"
              :key="t.id"
            >
              <td><strong>{{ t.atividade }}</strong></td>
              <td>
                {{ t.dataInicio }} a {{ t.dataTermino }}
                <span
                  v-if="t.encerradaEm"
                  class="etiqueta"
                >Encerrada em {{ t.encerradaEm }}</span>
              </td>
              <td>{{ t.diasSemana.join(', ') }} — {{ t.horario }}</td>
              <td>
                <span :class="t.totalInscritos >= t.vagas ? 'etiqueta etiqueta--vermelha' : 'etiqueta'">
                  {{ t.totalInscritos }} / {{ t.vagas }}
                </span>
                <span
                  v-if="t.aguardando"
                  class="etiqueta"
                >
                  {{ t.aguardando }} na espera
                </span>
              </td>
              <td>
                <div class="acoes-linha">
                  <button
                    type="button"
                    class="botao botao--pequeno botao--secundario"
                    @click="abrirInscricao(t)"
                  >
                    Inscrições
                  </button>
                  <template v-if="ehCoord && !t.encerradaEm">
                    <button
                      type="button"
                      class="botao botao--pequeno botao--secundario"
                      @click="abrirEditarTurma(t)"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      class="botao botao--pequeno botao--perigo"
                      @click="abrirEncerrarTurma(t)"
                    >
                      Encerrar
                    </button>
                  </template>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>

<style scoped>
.campo-grupo {
  display: flex;
  gap: var(--espaco-4, 1rem);
  flex-wrap: wrap;
}
.campo-grupo .campo {
  flex: 1;
  min-width: 200px;
}
.dias-lista {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
.turma-resumo {
  background: var(--cor-fundo-suave, #f8f9fa);
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
}
.formulario--inline {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  flex-wrap: wrap;
}
.secao-titulo {
  margin-top: 1.5rem;
}
.lista-inscritos {
  list-style: none;
  padding: 0;
  margin-top: 0.5rem;
}
.lista-inscritos li {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--cor-borda-suave, #eee);
}
.linha {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.linha__acoes {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.cancelamento {
  margin-top: 0.75rem;
  display: grid;
  gap: 0.75rem;
}
.aviso--atencao {
  border-color: #e8c46a;
  background: #fff6dc;
  color: #6b4e00;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}
.acoes-linha {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.etiqueta--vermelha {
  background: var(--cor-erro-fundo, #fce8e6);
  color: var(--cor-erro-texto, #c5221f);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
}
</style>
