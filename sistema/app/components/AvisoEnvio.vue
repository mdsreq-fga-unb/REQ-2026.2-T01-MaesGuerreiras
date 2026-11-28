<script setup lang="ts">
const { fila, semConexao, reenviando, reenviar, descartar } = useEnvio()

const aguardando = computed(() => fila.value.filter(envio => !envio.recusa))
const recusados = computed(() => fila.value.filter(envio => envio.recusa))
const visivel = computed(() => semConexao.value || fila.value.length > 0)

function contagem(n: number) {
  return n === 1 ? '1 registro' : `${n} registros`
}
</script>

<template>
  <ClientOnly>
    <section
      v-if="visivel"
      class="aviso-envio"
      role="status"
      aria-live="polite"
    >
      <p v-if="semConexao && !aguardando.length">
        <strong>Sem conexão.</strong> O que você salvar fica guardado neste aparelho e é enviado quando a conexão voltar.
      </p>
      <p v-else-if="aguardando.length">
        <strong>{{ contagem(aguardando.length) }} guardado{{ aguardando.length === 1 ? '' : 's' }} neste aparelho.</strong>
        {{ reenviando ? 'Enviando…' : semConexao ? 'Será enviado quando a conexão voltar.' : 'Tentando enviar.' }}
        <button
          v-if="!reenviando && !semConexao"
          type="button"
          class="botao botao--pequeno"
          @click="reenviar"
        >
          Enviar agora
        </button>
      </p>
      <ul
        v-if="aguardando.length"
        class="aviso-envio__lista"
      >
        <li
          v-for="envio in aguardando"
          :key="envio.chave"
        >
          {{ envio.rotulo }}
        </li>
      </ul>
      <div
        v-for="envio in recusados"
        :key="envio.chave"
        class="aviso-envio__recusa"
        role="alert"
      >
        <span><strong>{{ envio.rotulo }}</strong> não foi aceito quando a conexão voltou: {{ envio.recusa }}</span>
        <button
          type="button"
          class="botao botao--pequeno"
          @click="descartar(envio.chave)"
        >
          Descartar
        </button>
      </div>
    </section>
  </ClientOnly>
</template>

<style scoped>
.aviso-envio {
  margin: 16px 32px 0;
  max-width: 1140px;
  padding: 12px 14px;
  border: 1px solid var(--aviso-linha);
  border-radius: var(--raio);
  background: var(--aviso-fundo);
  color: var(--aviso);
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.aviso-envio p {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.aviso-envio__lista {
  margin: 0;
  padding-left: 20px;
}

.aviso-envio__recusa {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--aviso-linha);
}

@media (max-width: 600px) {
  .aviso-envio {
    margin: 12px 16px 0;
  }
}
</style>
