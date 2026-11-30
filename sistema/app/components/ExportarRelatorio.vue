<script setup lang="ts">
import { gerarCsv, nomeArquivo, type TabelaExportacao } from '~/utils/exportacao'
import { formatarData, hojeISO } from '~/utils/formato'

const props = defineProps<{ tabela: TabelaExportacao, geradoEm: string }>()

const erro = ref('')

function baixarCsv() {
  erro.value = ''
  try {
    const arquivo = new Blob([gerarCsv(props.tabela)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(arquivo)
    const link = document.createElement('a')
    link.href = url
    link.download = nomeArquivo(props.tabela.titulo, 'csv', hojeISO())
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }
  catch {
    erro.value = 'A exportação não foi concluída. Gere o relatório de novo e tente outra vez.'
  }
}

function imprimirPdf() {
  erro.value = ''
  const tituloOriginal = document.title
  try {
    document.title = nomeArquivo(props.tabela.titulo, 'pdf', hojeISO()).replace(/\.pdf$/, '')
    window.print()
  }
  catch {
    erro.value = 'A exportação não foi concluída. Gere o relatório de novo e tente outra vez.'
  }
  finally {
    document.title = tituloOriginal
  }
}
</script>

<template>
  <div>
    <div class="exportar nao-imprimir">
      <button
        type="button"
        class="botao botao--secundario botao--pequeno"
        @click="baixarCsv"
      >
        Exportar CSV
      </button>
      <button
        type="button"
        class="botao botao--secundario botao--pequeno"
        @click="imprimirPdf"
      >
        Exportar PDF
      </button>
      <span class="campo__dica">No PDF, escolha "Salvar como PDF" na janela de impressão.</span>
    </div>
    <p
      v-if="erro"
      class="aviso aviso--erro nao-imprimir"
      role="alert"
    >
      {{ erro }}
    </p>
    <div class="so-impressao impressao-cabecalho">
      <p class="impressao-cabecalho__marca">
        Associação Mães Guerreiras
      </p>
      <h2>{{ tabela.titulo }}</h2>
      <p
        v-for="f in tabela.filtros"
        :key="f.rotulo"
      >
        <strong>{{ f.rotulo }}:</strong> {{ f.valor }}
      </p>
      <p><strong>Gerado em:</strong> {{ formatarData(geradoEm) }}</p>
    </div>
  </div>
</template>

<style scoped>
.exportar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 0.75rem;
}
.impressao-cabecalho {
  margin-bottom: 12px;
}
.impressao-cabecalho h2 {
  margin: 0 0 6px;
}
.impressao-cabecalho p {
  margin: 0 0 2px;
}
.impressao-cabecalho__marca {
  font-size: 0.85em;
  color: #555;
}
</style>
