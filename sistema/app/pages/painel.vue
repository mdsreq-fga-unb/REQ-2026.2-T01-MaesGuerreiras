<script setup lang="ts">
const { data: sessao, error } = await useFetch('/api/acesso/sessao')

if (error.value) {
  await navigateTo('/login')
}

const ehCoord = computed(() => sessao.value?.perfil === 'coordenacao')
const envio = useEnvio()
if (sessao.value?.usuario.id) envio.iniciar(sessao.value.usuario.id)

async function sair() {
  const pendentes = envio.fila.value.length
  const pergunta = pendentes === 1
    ? 'Há 1 registro guardado neste aparelho que ainda não foi enviado. Se sair agora, ele será apagado. Sair mesmo assim?'
    : `Há ${pendentes} registros guardados neste aparelho que ainda não foram enviados. Se sair agora, eles serão apagados. Sair mesmo assim?`
  if (pendentes && !window.confirm(pergunta)) return
  envio.limparAoSair()
  const supabase = useSupabaseClient()
  await $fetch('/api/acesso/sair', { method: 'POST' }).catch(() => undefined)
  await supabase.auth.signOut()
  await navigateTo('/login', { external: true })
}
</script>

<template>
  <div class="moldura">
    <div class="moldura__menu">
      <MenuLateral
        :eh-coord="ehCoord"
        :email="sessao?.usuario.email"
        @sair="sair"
      />
    </div>
    <div class="moldura__conteudo">
      <AvisoEnvio />
      <NuxtPage />
    </div>
  </div>
</template>
