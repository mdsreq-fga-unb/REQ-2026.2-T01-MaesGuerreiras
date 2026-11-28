<script setup lang="ts">
import type { ConsentimentoResposta, FamiliaResposta, InativacaoParticipanteResposta, ParticipanteResposta, TurmaResposta } from '~/types/contratos'
import { novaChaveDeEnvio } from '~/utils/envio'
import { campoDoErro, mensagemErro } from '~/utils/http'
import { calcularIdade } from '~/utils/familias'

const { data: participantes, error, refresh } = await useFetch<ParticipanteResposta[]>('/api/participantes', { query: { situacao: 'todos' } })
const { data: familias } = await useFetch<FamiliaResposta[]>('/api/familias')
const { data: turmas } = await useFetch<TurmaResposta[]>('/api/turmas')
const { data: consentimentos, error: erroConsentimentos } = await useFetch<ConsentimentoResposta[]>('/api/consentimentos')
const { data: sessao } = await useFetch<{ perfil: string }>('/api/acesso/sessao')
const ehCoord = computed(() => sessao.value?.perfil === 'coordenacao')

const modo = ref<'lista' | 'novo' | 'vincular' | 'editar'>('lista')
const enviando = ref(false)

// Filtros de busca (RF19)
const filtroNome = ref('')
const filtroFamilia = ref('')
const filtroTurma = ref('')
const filtroSituacao = ref('ativo')

// Cadastro (RF16)
const nome = ref('')
const dataNascimento = ref('')
const telefone = ref('')
const observacoes = ref('')
const titularConsentimentoId = ref('')

// Vínculo (RF18)
const participanteSelecionado = ref<ParticipanteResposta | null>(null)
const familiaIdSelecionada = ref('')
const responsavelLegal = ref('')
const motivoAusenciaResponsavel = ref('')

const edicao = reactive({ nome: '', dataNascimento: '', telefone: '', observacoes: '' })

const erroCampo = ref('')
const aviso = ref('')
const sucesso = ref('')

type RascunhoParticipante = {
  nome: string
  dataNascimento: string
  telefone: string
  observacoes: string
  titularConsentimentoId: string
}

const envio = useEnvio()
const rascunho = envio.rascunho<RascunhoParticipante>('participante')

function camposDoCadastro(): RascunhoParticipante {
  return {
    nome: nome.value,
    dataNascimento: dataNascimento.value,
    telefone: telefone.value,
    observacoes: observacoes.value,
    titularConsentimentoId: titularConsentimentoId.value,
  }
}

onMounted(() => {
  const salvo = rascunho.ler()
  if (!salvo) return
  nome.value = salvo.nome
  dataNascimento.value = salvo.dataNascimento
  telefone.value = salvo.telefone
  observacoes.value = salvo.observacoes
  titularConsentimentoId.value = salvo.titularConsentimentoId
  modo.value = 'novo'
  sucesso.value = 'O cadastro que estava sendo preenchido foi recuperado.'
})

watch(camposDoCadastro, (campos) => {
  if (modo.value === 'novo') rascunho.gravar(campos)
}, { deep: true })

watch(envio.enviados, () => refresh())

function abrirNovo() {
  modo.value = 'novo'
  sucesso.value = ''
  aviso.value = ''
}

function abrirVincular(p: ParticipanteResposta) {
  participanteSelecionado.value = p
  familiaIdSelecionada.value = p.familiaId || ''
  responsavelLegal.value = p.responsavelLegal || ''
  motivoAusenciaResponsavel.value = p.motivoAusenciaResponsavel || ''
  modo.value = 'vincular'
  sucesso.value = ''
  aviso.value = ''
}

function abrirEditar(p: ParticipanteResposta) {
  participanteSelecionado.value = p
  edicao.nome = p.nome
  edicao.dataNascimento = p.dataNascimento
  edicao.telefone = p.telefone ?? ''
  edicao.observacoes = p.observacoes ?? ''
  modo.value = 'editar'
  sucesso.value = ''
  aviso.value = ''
}

function cancelar() {
  modo.value = 'lista'
  nome.value = ''
  dataNascimento.value = ''
  telefone.value = ''
  observacoes.value = ''
  titularConsentimentoId.value = ''
  participanteSelecionado.value = null
  familiaIdSelecionada.value = ''
  responsavelLegal.value = ''
  motivoAusenciaResponsavel.value = ''
  erroCampo.value = ''
  aviso.value = ''
  rascunho.apagar()
}

async function cadastrar() {
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  const chave = novaChaveDeEnvio()
  const nomeInformado = nome.value.trim()
  try {
    const resultado = await envio.enviarOuGuardar({
      chave,
      tipo: 'participante',
      url: '/api/participantes',
      rotulo: `Participante ${nomeInformado}`,
      corpo: {
        nome: nome.value,
        dataNascimento: dataNascimento.value,
        telefone: telefone.value || null,
        observacoes: observacoes.value || null,
        titularConsentimentoId: titularConsentimentoId.value,
        chaveEnvio: chave,
      },
    })
    sucesso.value = resultado.guardado
      ? `Sem conexão: o participante "${nomeInformado}" ficou guardado neste aparelho e será enviado quando a conexão voltar.`
      : `Participante "${nomeInformado}" cadastrado com sucesso.`
    cancelar()
    if (!resultado.guardado) await refresh()
  }
  catch (falha) {
    const campo = campoDoErro(falha)
    if (campo) {
      erroCampo.value = mensagemErro(falha)
    }
    else {
      aviso.value = mensagemErro(falha)
    }
  }
  finally {
    enviando.value = false
  }
}

async function salvarEdicao() {
  if (!participanteSelecionado.value) return
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    await $fetch(`/api/participantes/${participanteSelecionado.value.id}`, {
      method: 'PATCH',
      body: {
        nome: edicao.nome,
        dataNascimento: edicao.dataNascimento,
        telefone: edicao.telefone || null,
        observacoes: edicao.observacoes || null,
      },
    })
    sucesso.value = `Cadastro de "${edicao.nome.trim()}" atualizado.`
    cancelar()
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

async function inativar(p: ParticipanteResposta) {
  const turmasAtuais = p.turmas?.map(t => t.atividade).join(', ')
  const consequencia = turmasAtuais
    ? ` As inscrições em turmas em andamento (${turmasAtuais}) serão canceladas com o motivo "desligamento da associação".`
    : ''
  if (!window.confirm(`Inativar ${p.nome}? O cadastro sai das buscas padrão e o histórico é mantido.${consequencia}`)) return
  sucesso.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    const resultado = await $fetch<InativacaoParticipanteResposta>(`/api/participantes/${p.id}/inativar`, { method: 'POST' })
    const partes = [`${p.nome} foi inativado.`]
    if (resultado.turmasCanceladas.length) {
      partes.push(`Inscrições canceladas: ${resultado.turmasCanceladas.map(t => t.atividade).join(', ')}.`)
    }
    if (resultado.filasRetiradas) {
      partes.push(`Retirado de ${resultado.filasRetiradas} lista(s) de espera.`)
    }
    sucesso.value = partes.join(' ')
    await refresh()
  }
  catch (falha) {
    aviso.value = mensagemErro(falha)
  }
  finally {
    enviando.value = false
  }
}

async function vincular() {
  if (!participanteSelecionado.value) return
  erroCampo.value = ''
  aviso.value = ''
  enviando.value = true
  try {
    await $fetch(`/api/participantes/${participanteSelecionado.value.id}/vinculo-familiar`, {
      method: 'POST',
      body: {
        familiaId: familiaIdSelecionada.value,
        responsavelLegal: responsavelLegal.value || null,
        motivoAusenciaResponsavel: motivoAusenciaResponsavel.value || null,
      },
    })
    sucesso.value = `Vínculo familiar de "${participanteSelecionado.value.nome}" atualizado.`
    cancelar()
    await refresh()
  }
  catch (falha) {
    const campo = campoDoErro(falha)
    if (campo) {
      erroCampo.value = mensagemErro(falha)
    }
    else {
      aviso.value = mensagemErro(falha)
    }
  }
  finally {
    enviando.value = false
  }
}

// RF19: Busca por nome, família ou atividade
const participantesFiltrados = computed(() => {
  if (!participantes.value) return []
  return participantes.value.filter((p) => {
    if (filtroNome.value.trim() && !p.nome.toLowerCase().includes(filtroNome.value.trim().toLowerCase())) {
      return false
    }
    if (filtroFamilia.value && p.familiaId !== filtroFamilia.value) {
      return false
    }
    if (filtroTurma.value && !p.turmas?.some(t => t.id === filtroTurma.value)) {
      return false
    }
    if (filtroSituacao.value && p.situacao !== filtroSituacao.value) {
      return false
    }
    return true
  })
})

const titularesComConsentimento = computed(() => consentimentos.value?.filter(titular =>
  titular.consentimentos.some(consentimento =>
    consentimento.finalidade === 'cadastro_atendimento' && consentimento.concedido,
  ),
) ?? [])

const ehMenor = computed(() => {
  if (!participanteSelecionado.value) return false
  return calcularIdade(participanteSelecionado.value.dataNascimento) < 18
})
</script>

<template>
  <div>
    <CabecalhoPagina
      v-if="modo !== 'lista'"
      :voltar="'Participantes'"
      :titulo="modo === 'novo' ? 'Cadastrar participante' : modo === 'editar' ? 'Atualizar participante' : 'Vínculo familiar e responsável legal'"
      @voltar="cancelar"
    />
    <CabecalhoPagina
      v-else
      titulo="Participantes atendidos"
      descricao="Cadastro, atualização, vínculo e busca de participantes (RF16 a RF19)"
    >
      <template #acoes>
        <button
          type="button"
          class="botao botao--primario"
          @click="abrirNovo"
        >
          Novo participante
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

    <!-- Cadastro de participante (RF16) -->
    <div
      v-if="modo === 'novo'"
      class="cartao"
    >
      <form
        class="formulario"
        @submit.prevent="cadastrar"
      >
        <div class="campo">
          <label for="p-consentimento">Consentimento para cadastro e atendimento *</label>
          <select
            id="p-consentimento"
            v-model="titularConsentimentoId"
            required
          >
            <option value="">
              Selecione um titular com consentimento vigente...
            </option>
            <option
              v-for="titular in titularesComConsentimento"
              :key="titular.titularId"
              :value="titular.titularId"
            >
              {{ titular.nome }}
            </option>
          </select>
          <p
            v-if="erroConsentimentos || titularesComConsentimento.length === 0"
            class="texto-apagado"
          >
            Não há titular com consentimento vigente disponível.
            <NuxtLink to="/painel/consentimentos">
              Registrar consentimento
            </NuxtLink>
          </p>
        </div>

        <div class="campo">
          <label for="p-nome">Nome completo *</label>
          <input
            id="p-nome"
            v-model="nome"
            type="text"
            required
            placeholder="Nome da pessoa atendida"
          >
        </div>

        <div class="campo">
          <label for="p-nasc">Data de nascimento *</label>
          <input
            id="p-nasc"
            v-model="dataNascimento"
            type="date"
            required
          >
        </div>

        <div class="campo">
          <label for="p-tel">Telefone (opcional)</label>
          <input
            id="p-tel"
            v-model="telefone"
            type="tel"
            placeholder="(61) 99999-9999"
          >
        </div>

        <div class="campo">
          <label for="p-obs">Observações (opcional)</label>
          <textarea
            id="p-obs"
            v-model="observacoes"
            rows="3"
            placeholder="Informações médicas, restrições ou necessidades"
          />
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
            :disabled="enviando || titularesComConsentimento.length === 0"
          >
            {{ enviando ? 'Salvando...' : 'Salvar participante' }}
          </button>
        </div>
      </form>
    </div>

    <div
      v-else-if="modo === 'editar' && participanteSelecionado"
      class="cartao"
    >
      <form
        class="formulario"
        @submit.prevent="salvarEdicao"
      >
        <div class="campo">
          <label for="e-nome">Nome completo *</label>
          <input
            id="e-nome"
            v-model="edicao.nome"
            type="text"
            required
          >
        </div>

        <div class="campo">
          <label for="e-nasc">Data de nascimento *</label>
          <input
            id="e-nasc"
            v-model="edicao.dataNascimento"
            type="date"
            required
          >
        </div>

        <div class="campo">
          <label for="e-tel">Telefone (opcional)</label>
          <input
            id="e-tel"
            v-model="edicao.telefone"
            type="tel"
            placeholder="(61) 99999-9999"
          >
        </div>

        <div class="campo">
          <label for="e-obs">Observações (opcional)</label>
          <textarea
            id="e-obs"
            v-model="edicao.observacoes"
            rows="3"
          />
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
            {{ enviando ? 'Salvando...' : 'Salvar alterações' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Vínculo familiar (RF18) -->
    <div
      v-else-if="modo === 'vincular' && participanteSelecionado"
      class="cartao"
    >
      <form
        class="formulario"
        @submit.prevent="vincular"
      >
        <p><strong>Participante:</strong> {{ participanteSelecionado.nome }} ({{ calcularIdade(participanteSelecionado.dataNascimento) }} anos)</p>

        <div class="campo">
          <label for="v-fam">Família vinculada *</label>
          <select
            id="v-fam"
            v-model="familiaIdSelecionada"
            required
          >
            <option value="">
              Selecione uma família cadastrada...
            </option>
            <option
              v-for="f in familias"
              :key="f.id"
              :value="f.id"
            >
              {{ f.nomeResponsavel }} ({{ f.logradouro }})
            </option>
          </select>
        </div>

        <div class="campo">
          <label for="v-resp">Nome do responsável legal {{ ehMenor ? '*' : '(opcional)' }}</label>
          <input
            id="v-resp"
            v-model="responsavelLegal"
            type="text"
            placeholder="Nome do responsável legal"
          >
        </div>

        <div
          v-if="ehMenor"
          class="campo"
        >
          <label for="v-motivo">Motivo de exceção sem responsável legal (ex.: instituição de acolhimento)</label>
          <textarea
            id="v-motivo"
            v-model="motivoAusenciaResponsavel"
            rows="2"
            placeholder="Exige motivo registrado para menor de 18 anos sem responsável legal (RN08)"
          />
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
            {{ enviando ? 'Salvando...' : 'Salvar vínculo' }}
          </button>
        </div>
      </form>
    </div>

    <!-- Filtros e Tabela de participantes (RF19) -->
    <div
      v-else
      class="cartao"
    >
      <div class="filtros-busca">
        <div class="filtro-item">
          <label for="b-nome">Nome:</label>
          <input
            id="b-nome"
            v-model="filtroNome"
            type="search"
            placeholder="Buscar por nome..."
          >
        </div>

        <div class="filtro-item">
          <label for="b-fam">Família:</label>
          <select
            id="b-fam"
            v-model="filtroFamilia"
          >
            <option value="">
              Todas as famílias
            </option>
            <option
              v-for="f in familias"
              :key="f.id"
              :value="f.id"
            >
              {{ f.nomeResponsavel }}
            </option>
          </select>
        </div>

        <div class="filtro-item">
          <label for="b-turma">Atividade / Turma:</label>
          <select
            id="b-turma"
            v-model="filtroTurma"
          >
            <option value="">
              Todas as turmas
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

        <div class="filtro-item">
          <label for="b-situacao">Situação:</label>
          <select
            id="b-situacao"
            v-model="filtroSituacao"
          >
            <option value="ativo">
              Ativos
            </option>
            <option value="inativo">
              Inativos
            </option>
            <option value="">
              Todas as situações
            </option>
          </select>
        </div>
      </div>

      <div
        v-if="error"
        class="aviso aviso--erro"
      >
        Não foi possível carregar os participantes.
      </div>

      <div
        v-else-if="participantesFiltrados.length === 0"
        class="vazio"
      >
        Nenhum participante encontrado (CA-RF19-03).
      </div>

      <table
        v-else
        class="tabela"
      >
        <thead>
          <tr>
            <th>Nome</th>
            <th>Nascimento (Idade)</th>
            <th>Família</th>
            <th>Responsável legal</th>
            <th>Turmas</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="p in participantesFiltrados"
            :key="p.id"
          >
            <td>
              <strong>{{ p.nome }}</strong>
              <span
                v-if="p.situacao === 'inativo'"
                class="etiqueta"
              > Inativo</span>
            </td>
            <td>{{ p.dataNascimento }} ({{ calcularIdade(p.dataNascimento) }} anos)</td>
            <td>
              <span v-if="p.familia">{{ p.familia.nomeResponsavel }}</span>
              <span
                v-else
                class="texto-apagado"
              >Sem família vinculada</span>
            </td>
            <td>
              <span v-if="p.responsavelLegal">{{ p.responsavelLegal }}</span>
              <span
                v-else-if="p.motivoAusenciaResponsavel"
                class="etiqueta"
              >Exceção: {{ p.motivoAusenciaResponsavel }}</span>
              <span
                v-else
                class="texto-apagado"
              >—</span>
            </td>
            <td>
              <span
                v-for="t in p.turmas"
                :key="t.id"
                class="etiqueta etiqueta--azul"
              >{{ t.atividade }} </span>
              <span
                v-if="!p.turmas || p.turmas.length === 0"
                class="texto-apagado"
              >Nenhuma</span>
            </td>
            <td>
              <div
                v-if="p.situacao === 'ativo'"
                class="acoes-linha"
              >
                <button
                  type="button"
                  class="botao botao--pequeno botao--secundario"
                  @click="abrirEditar(p)"
                >
                  Editar
                </button>
                <button
                  type="button"
                  class="botao botao--pequeno botao--secundario"
                  @click="abrirVincular(p)"
                >
                  Vincular família
                </button>
                <button
                  v-if="ehCoord"
                  type="button"
                  class="botao botao--pequeno botao--perigo"
                  :disabled="enviando"
                  @click="inativar(p)"
                >
                  Inativar
                </button>
              </div>
              <span
                v-else
                class="texto-apagado"
              >Histórico mantido</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.filtros-busca {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-3, 0.75rem);
  margin-bottom: var(--espaco-4, 1rem);
}
.filtro-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
  min-width: 180px;
}
.filtro-item input,
.filtro-item select {
  padding: 0.45rem 0.65rem;
  border: 1px solid var(--cor-borda, #ccc);
  border-radius: var(--raio, 4px);
}
.texto-apagado {
  color: var(--cor-mutada, #666);
  font-size: 0.9rem;
}
.acoes-linha {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.etiqueta--azul {
  background: var(--cor-primaria-fundo, #e8f0fe);
  color: var(--cor-primaria, #1a73e8);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-right: 0.25rem;
}
</style>
