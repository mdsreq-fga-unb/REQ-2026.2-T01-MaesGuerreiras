<script setup lang="ts">
import { campoDoErro, mensagemErro } from '~/utils/http'

// Justificar (RF29, RN16) e corrigir (RF30, RN17) um registro de frequência de qualquer data.
// As regras de quem pode e até quando ficam no servidor e no banco; esta janela só mostra a recusa.
const props = defineProps<{
  frequenciaId: string
  nome: string
  dataEncontro: string
  modo: 'justificar' | 'corrigir'
  presenteAtual: boolean
  ehCoordenacao: boolean
}>()

const emit = defineEmits<{
  fechar: []
  salvo: [mensagem: string]
}>()

const motivoJustificativa = ref('')
const motivoCorrecao = ref('')
const novaPresenca = ref(!props.presenteAtual)
const enviando = ref(false)
const erro = ref('')

async function confirmar() {
  erro.value = ''
  enviando.value = true
  try {
    // Rota como string simples: evita a inferência pesada de tipos das rotas do Nitro no typecheck.
    const base: string = `/api/frequencias/${props.frequenciaId}`
    if (props.modo === 'justificar') {
      await $fetch(`${base}/justificar`, {
        method: 'POST',
        body: { motivo: motivoJustificativa.value },
      })
      emit('salvo', `Falta de ${props.dataEncontro} justificada com sucesso.`)
    }
    else {
      await $fetch(base, {
        method: 'PATCH',
        body: {
          presente: novaPresenca.value,
          motivoCorrecao: motivoCorrecao.value || undefined,
        },
      })
      emit('salvo', `Correção da frequência de ${props.dataEncontro} salva com sucesso (RN17).`)
    }
  }
  catch (falha) {
    // O aviso aparece dentro da janela, que continua aberta para a pessoa corrigir ou cancelar.
    erro.value = campoDoErro(falha) === 'motivoCorrecao'
      ? 'A Coordenação deve informar o motivo da correção (CA-RF30-04).'
      : mensagemErro(falha)
  }
  finally {
    enviando.value = false
  }
}
</script>

<template>
  <div class="modal-fundo">
    <div
      class="modal-cartao"
      role="dialog"
      aria-modal="true"
      :aria-label="modo === 'corrigir' ? 'Corrigir frequência' : 'Justificar falta'"
    >
      <h3>{{ modo === 'corrigir' ? 'Corrigir frequência' : 'Justificar falta' }}</h3>
      <p><strong>Participante:</strong> {{ nome }}</p>
      <p><strong>Encontro de:</strong> {{ dataEncontro }}</p>

      <div
        v-if="erro"
        class="aviso aviso--erro"
        role="alert"
      >
        {{ erro }}
      </div>

      <div
        v-if="modo === 'corrigir'"
        class="campo"
      >
        <label for="jf-presenca">Nova situação:</label>
        <select
          id="jf-presenca"
          v-model="novaPresenca"
        >
          <option :value="true">
            Presente
          </option>
          <option :value="false">
            Ausente
          </option>
        </select>
      </div>

      <div
        v-if="modo === 'justificar'"
        class="campo"
      >
        <label for="jf-just">Motivo da justificativa de falta (RN16) *:</label>
        <textarea
          id="jf-just"
          v-model="motivoJustificativa"
          rows="3"
          placeholder="Ex.: Atestado médico, compromisso escolar"
        />
      </div>

      <div
        v-if="modo === 'corrigir' && ehCoordenacao"
        class="campo"
      >
        <label for="jf-corr">Motivo da correção pela Coordenação (RN17 / CA-RF30-04) *:</label>
        <textarea
          id="jf-corr"
          v-model="motivoCorrecao"
          rows="2"
          placeholder="Motivo obrigatório para correção pela Coordenação"
        />
      </div>

      <div class="formulario__acoes">
        <button
          type="button"
          class="botao botao--secundario"
          @click="emit('fechar')"
        >
          Cancelar
        </button>
        <button
          type="button"
          class="botao botao--primario"
          :disabled="enviando || (modo === 'justificar' && !motivoJustificativa.trim())"
          @click="confirmar"
        >
          {{ enviando ? 'Salvando...' : modo === 'justificar' ? 'Confirmar justificativa' : 'Confirmar correção' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-fundo {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-cartao {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
}
</style>
