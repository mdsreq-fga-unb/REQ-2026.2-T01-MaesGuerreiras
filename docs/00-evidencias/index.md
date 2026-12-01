# Evidências e Gravações

## Apresentação de 08/09/2026

Primeira apresentação do projeto, referente à Unidade 1 da disciplina.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/E2AdUEvNK94" title="Apresentação Mães Guerreiras, 08/09/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Reunião de análise de feedbacks - 28/09/2026

Reunião da equipe para analisar os feedbacks recebidos sobre os Requisitos Funcionais e Não Funcionais.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/4JEa_iDmdDwc" title="Reunião de análise de feedbacks, 28/09/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

### Registro da revisão por pares

Registro dos apontamentos recebidos, das decisões da equipe e dos ajustes realizados ou justificativas.

O documento preserva a numeração e as decisões da época da revisão. A versão vigente dos requisitos está no [catálogo integrado](../08-requisitos/index.md).

<iframe
  src="../assets/evidencias/revisao-por-pares.pdf"
  width="100%"
  height="650"
  title="Registro da revisão por pares">
</iframe>

[Abrir o PDF](../assets/evidencias/revisao-por-pares.pdf) · [Abrir a planilha original](https://unbbr-my.sharepoint.com/:x:/g/personal/241025944_aluno_unb_br/IQCbSpTTKq4_QYSLvXP93hPDAS0wmCFgCMQMZj8bRtR4hm4?e=mpUoMl)

## Avaliação do valor de negócio - 25/09/2026

Reunião com Makio para avaliação do valor de negócio dos requisitos, como parte da priorização do
MVP.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/G1tmrxZk-PI" title="Avaliação do valor de negócio, 25/09/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Validação do MVP - 28/09/2026

Reunião com Makio para validação do escopo do MVP definido pela equipe.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/0LL0tytCAfM" title="Validação do MVP, 28/09/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Sprint 6 — back-end de acesso, consentimentos e doações (issue #33)

Registro das verificações locais realizadas em 31/10/2026. As informações abaixo descrevem aquele conjunto de evidências e não devem ser interpretadas como a situação atual de todos os requisitos.

- Migrations:
    - `sistema/supabase/migrations/20261031000000_acesso_consentimentos_doacoes.sql`
    - `sistema/supabase/migrations/20261031100000_integridade_sprint6.sql`
    - `sistema/supabase/migrations/20261031120000_restringir_rpc_de_acesso.sql`
    - `sistema/supabase/migrations/20261031130000_restringir_saida_sintetica.sql`
- Testes automatizados: `sistema/test/acesso.test.ts`, `consentimentos.test.ts` e `doacoes.test.ts` — 29 testes passaram localmente em 31/10/2026.
- Verificações locais em 31/10/2026: `npm run typecheck`, `npm run lint`, `npm run build`, migrations aplicadas ao Supabase local e `supabase db lint --local` sem erros.
- Essas verificações locais, isoladamente, não comprovam deploy em homologação, execução do CI, validação com Makio nem teste HTTP/RLS ponta a ponta.
- RNF03 — laboratório: o teste `RNF03 consulta de saldo` calcula 50 categorias com entradas e saídas em menos de 3 segundos no runner do Vitest. A consulta HTTP envia `Server-Timing`.
- RNF03 — conexão móvel: o protocolo de medição está no `sistema/README.md`. Este registro local não apresenta uma medição de atendimento integral ao RNF03 em conexão 3G/4G.

**Alcance da evidência de desempenho:** o teste local do cálculo de saldo e o valor de `Server-Timing`, isoladamente, não comprovam o tempo até o resultado aparecer no navegador. Uma medição de atendimento ao RNF03 deve identificar a versão avaliada, a conexão 3G/4G utilizada, o conjunto de consultas e os resultados, verificando o limite de 3 segundos em pelo menos 95% das requisições.

### Pendências e referências de preparação da Sprint 6

O registro original remete à [aplicação da DoR](../13-dor-dod/index.md#136-aplicacao-da-dor-aos-requisitos-da-sprint-6), que documenta a confirmação dos perfis por Makio, a validação dos protótipos e dos comportamentos detalhados e a definição dos campos de cadastro de usuário, com as atualizações e pendências ali identificadas.

### Impedimentos e limites de escopo do registro original

- A possibilidade de doação anônima, mencionada no CA-RF08-06, aguardava confirmação da coordenação.
- Famílias, participantes e destinação real de doações (RF10) estavam fora da implementação apresentada neste registro da Sprint 6 e pertenciam ao planejamento da Sprint 7.

As decisões posteriores e a situação atual dos requisitos devem ser consultadas no [catálogo integrado](../08-requisitos/index.md) e no [Histórico de evolução](../14-historico/index.md). As validações posteriores estão registradas nas atas de [02/11/2026](../00-atas/index.md#ata-de-02112026) e [15/11/2026](../00-atas/index.md#ata-de-15112026).

**Registro posterior:** a [issue #35](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/35) relata, em 02/11/2026, 20 medições da consulta HTTP de saldo com Fast 3G simulado, máximo de 2,05 segundos, na versão indicada como `main @ 36a37ed`. Essa evidência se refere à requisição HTTP; não comprova, isoladamente, o tempo até a apresentação completa do resultado na tela.

## Apresentação da Unidade 2 - 12/10/2026

Gravação da apresentação do projeto referente à Unidade 2 da disciplina.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/yLagJ1zh3Kw" title="Apresentação da Unidade 2, 12/10/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Priorização de requisitos, versão 2 - outubro de 2026

Planilha em que a cliente avaliou o valor de negócio de cada requisito (RF01 a RF45), com critério e
justificativa, e a equipe avaliou esforço, complexidade e lacuna de capacidade. Substitui a avaliação
por característica de produto e é a base da matriz do [MVP](../10-mvp/index.md#104-matriz-que-leva-a-escolha-do-mvp).

[Abrir a planilha de priorização v2](https://docs.google.com/spreadsheets/d/1k2YFjudQxFV-SecOvGi2Ta5RNQU3BmGNQqUgQscksvA/edit?usp=sharing)

## Avaliação do protótipo - 26/10/2026

Reunião com Makio para apresentação e avaliação do protótipo do MVP. Os ajustes solicitados estão na [ata de 26/10/2026](../00-atas/index.md#ata-de-26102026).

<iframe width="100%" height="480" src="https://www.youtube.com/embed/EPVsBDcXRdI" title="Avaliação do protótipo com Makio, 26/10/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

### Protótipo no Figma

Versão apresentada ao Makio em 26/10/2026, com os ajustes pedidos na reunião:
[abrir o protótipo no Figma](https://www.figma.com/design/0qX1e0oO6JqhROswfk3oyI/Prot%C3%B3tipo---M%C3%A3es-Guerreiras?node-id=91-98){target="_blank"}.

<iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="100%" height="480" src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fdesign%2F0qX1e0oO6JqhROswfk3oyI%2FProt%25C3%25B3tipo---M%25C3%25A3es-Guerreiras%3Fnode-id%3D91-98" allowfullscreen title="Protótipo do MVP no Figma"></iframe>

<h3 id="feedback-complementar-pelo-whatsapp">Feedback complementar pelo WhatsApp</h3>

<p>
  Após a apresentação, Makio explorou o protótipo e enviou sua avaliação
  e os ajustes solicitados pelo WhatsApp. As capturas também incluem
  a resposta da equipe.
</p>

<p><small>Clique em uma imagem para ampliar.</small></p>

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;">

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/feedback-makio-01.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/feedback-makio-01.jpg"
        alt="Avaliação geral do protótipo por Makio"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>1. Avaliação geral</strong><br>
      Impressões sobre o protótipo.
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/feedback-makio-02.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/feedback-makio-02.jpg"
        alt="Ajustes solicitados por Makio"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>2. Ajustes solicitados</strong><br>
      Pontos levantados pelo cliente.
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/feedback-makio-03.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/feedback-makio-03.jpg"
        alt="Resposta da equipe aos feedbacks de Makio"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>3. Resposta da equipe</strong><br>
      Ajustes informados e encaminhamentos.
    </figcaption>
  </figure>

</div>

## Validação da Sprint 6 com Makio - 02/11/2026

Gravação da reunião de 02/11/2026, em que Makio testou em homologação as funcionalidades da
Sprint 6. Resumo na [ata de 02/11](../00-atas/index.md#ata-de-02112026).

<iframe width="100%" height="480" src="https://www.youtube.com/embed/3ikTwwXo4gc" title="Validação da Sprint 6 com Makio" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Validação da Sprint 7 com Makio - 15/11/2026

Gravação da reunião de 15/11/2026, em que Makio validou as funcionalidades da Sprint 7 em um teste
de usabilidade baseado em tarefas. Resumo na [ata de 15/11](../00-atas/index.md#ata-de-15112026).

<iframe width="100%" height="480" src="https://www.youtube.com/embed/xxa7t4qYJCY" title="Validação da Sprint 7 com Makio, 15/11/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Validação do RF29 e do RF30 com Makio - 28/11/2026

Capturas das tarefas feitas por Makio em homologação, com dados fictícios, e da conversa em que a
equipe enviou o roteiro e Makio respondeu com os resultados e a rotina da associação. Resumo na
[ata de 28/11](../00-atas/index.md#ata-de-28112026).

<p><small>Clique em uma imagem para ampliar.</small></p>

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;">

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-1-educadora-corrige.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-1-educadora-corrige.jpg"
        alt="Tarefa 1: Educadora corrige a própria chamada"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 1</strong><br>
      Educadora corrige a própria chamada
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-2-outra-educadora-recusada.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-2-outra-educadora-recusada.jpg"
        alt="Tarefa 2: Outra educadora é recusada (RN17)"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 2</strong><br>
      Outra educadora é recusada (RN17)
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-3-coordenacao-sem-motivo.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-3-coordenacao-sem-motivo.jpg"
        alt="Tarefa 3: Coordenação sem motivo é recusada"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 3</strong><br>
      Coordenação sem motivo é recusada
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-3-continua-presente.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-3-continua-presente.jpg"
        alt="Tarefa 3: Depois de Cancelar, continua Presente"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 3</strong><br>
      Depois de Cancelar, continua Presente
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-4-coordenacao-com-motivo.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-4-coordenacao-com-motivo.jpg"
        alt="Tarefa 4: Coordenação corrige com motivo"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 4</strong><br>
      Coordenação corrige com motivo
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-4-frequencia.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-4-frequencia.jpg"
        alt="Tarefa 4: Frequência mostra Ausente em 28/11"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 4</strong><br>
      Frequência mostra Ausente em 28/11
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-coordenacao-erro-dois-campos.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-coordenacao-erro-dois-campos.jpg"
        alt="Tarefa 5: Coordenação: erro com os dois campos"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 5</strong><br>
      Coordenação: erro com os dois campos
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-coordenacao-erro-um-campo.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-coordenacao-erro-um-campo.jpg"
        alt="Tarefa 5: Coordenação: erro só com o motivo da falta"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 5</strong><br>
      Coordenação: erro só com o motivo da falta
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-educadora-justifica.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-educadora-justifica.jpg"
        alt="Tarefa 5: Educadora justifica a falta"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 5</strong><br>
      Educadora justifica a falta
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-frequencia.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/tarefa-5-frequencia.jpg"
        alt="Tarefa 5: Frequência mostra a falta justificada"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 5</strong><br>
      Frequência mostra a falta justificada
    </figcaption>
  </figure>

</div>

### Roteiro e resposta pelo WhatsApp

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;">

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-01.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-01.jpg"
        alt="WhatsApp 1: Roteiro enviado pela equipe"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 1</strong><br>
      Roteiro enviado pela equipe
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-02.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-02.jpg"
        alt="WhatsApp 2: Roteiro, tarefas 2 a 6"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 2</strong><br>
      Roteiro, tarefas 2 a 6
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-03.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-03.jpg"
        alt="WhatsApp 3: Fim do roteiro e início da resposta"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 3</strong><br>
      Fim do roteiro e início da resposta
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-04.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-04.jpg"
        alt="WhatsApp 4: Resposta: tarefas 3 a 5"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 4</strong><br>
      Resposta: tarefas 3 a 5
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-05.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf29-rf30-2026-11-28/whatsapp-05.jpg"
        alt="WhatsApp 5: Respostas sobre a rotina e resumo"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 5</strong><br>
      Respostas sobre a rotina e resumo
    </figcaption>
  </figure>

</div>

## Revalidação do RF27, do RF29 e do RF30 com Makio - 30/11/2026

Capturas das tarefas feitas por Makio em homologação, com dados fictícios, depois das correções das
issues #135, #136 e #137, e da conversa em que a equipe enviou o roteiro e Makio respondeu com os
resultados e o aceite. Resumo na [ata de 30/11](../00-atas/index.md#ata-de-30112026).

<p><small>Clique em uma imagem para ampliar.</small></p>

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;">

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-1-dia-sem-encontro.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-1-dia-sem-encontro.jpg"
        alt="Tarefa 1: Chamada recusada em dia sem encontro (RN15)"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 1</strong><br>
      Chamada recusada em dia sem encontro (RN15)
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-2-coordenacao-justifica.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-2-coordenacao-justifica.jpg"
        alt="Tarefa 2: Coordenação justifica a falta de hoje"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 2</strong><br>
      Coordenação justifica a falta de hoje
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-2-frequencia.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-2-frequencia.jpg"
        alt="Tarefa 2: Frequência mostra as faltas justificadas"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 2</strong><br>
      Frequência mostra as faltas justificadas
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-3-erro-dentro-da-janela.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-3-erro-dentro-da-janela.jpg"
        alt="Tarefa 3: Recusa dentro da janela "Corrigir frequência""
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 3</strong><br>
      Recusa dentro da janela "Corrigir frequência"
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-4-historico.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/tarefa-4-historico.jpg"
        alt="Tarefa 6: Histórico com autor, data, hora e valores"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>Tarefa 6</strong><br>
      Histórico com autor, data, hora e valores
    </figcaption>
  </figure>

</div>

### Roteiro e resposta pelo WhatsApp

<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;">

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-01.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-01.jpg"
        alt="WhatsApp 1: Roteiro enviado pela equipe"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 1</strong><br>
      Roteiro enviado pela equipe
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-02.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-02.jpg"
        alt="WhatsApp 2: Roteiro, tarefas 2 a 5"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 2</strong><br>
      Roteiro, tarefas 2 a 5
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-03.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-03.jpg"
        alt="WhatsApp 3: Fim do roteiro e início da resposta"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 3</strong><br>
      Fim do roteiro e início da resposta
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-04.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-04.jpg"
        alt="WhatsApp 4: Resposta: justificativa, correção e histórico"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 4</strong><br>
      Resposta: justificativa, correção e histórico
    </figcaption>
  </figure>

  <figure style="flex: 1 1 180px; min-width: 0; max-width: 260px; margin: 0;">
    <a href="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-05.jpg" target="_blank" rel="noopener">
      <img
        src="../assets/evidencias/validacao-rf27-rf29-rf30-2026-11-30/whatsapp-05.jpg"
        alt="WhatsApp 5: Observação sobre 29/11 e aceite"
        style="display: block; width: 100%; border-radius: 12px; box-shadow: 0 3px 12px rgba(0,0,0,0.15);">
    </a>
    <figcaption style="margin-top: 10px; text-align: center; font-size: 0.85em;">
      <strong>WhatsApp 5</strong><br>
      Observação sobre 29/11 e aceite
    </figcaption>
  </figure>

</div>

## Validação final com Makio - 30/11/2026

Gravação da reunião de validação final do sistema com Makio, em homologação e com dados fictícios, ao fim da Sprint 8.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/U71Y-xmTan8" title="Validação final com Makio, 30/11/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Retrospectiva da Sprint 6 - 10/11/2026

Gravação da retrospectiva da Sprint 6, feita pela equipe.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/7EWACGZe6H4" title="Retrospectiva da Sprint 6, 10/11/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>


A retrospectiva foi organizada em **Começar, Parar e Continuar**. O ponto de partida foi a diferença entre a validação funcional feita por Makio em 02/11 e a verificação da Definição de Pronto: embora as oito funcionalidades da Sprint 6 tenham sido validadas em homologação, **0 de 8 RFs estavam concluídos pela DoD naquela data**. A validação com o cliente, portanto, não foi tratada como sinônimo de conclusão.

### Começar

- **Isabella — contratos entre front-end e back-end:** combinar durante o planejamento os contratos das rotas, incluindo o que cada API recebe e devolve, para que as telas possam avançar sem esperar a integração.
- **Ian — preparação antecipada e automação:** abrir as issues das sprints com mais antecedência e incluir desde o início as caixas da DoD para que a automação possa atuar.
- **Luis — aplicar a DoR antes de puxar histórias:** conferir se o protótipo está validado e se as permissões estão confirmadas.
- **Luan — acompanhamento do trabalho:** definir metas diárias ou semanais para evitar acúmulo e aproveitar mais os componentes do Nuxt.
- **Vitor — integração frequente:** fazer commits com frequência.
- **Pedro — integração contínua desde o início:** abrir o PR das telas junto com o back-end, já conectado ao CI e ao `db:test`.

### Parar

- **Isabella:** esperar o back-end ficar pronto para começar a integrar as telas.
- **Ian:** deixar o refinamento das histórias de usuário para a véspera da sprint seguinte.
- **Luis:** tratar “validado pelo Makio” como “pronto”, sem conferir os testes e as evidências exigidos pela DoD.
- **Luan:** deixar sprints abertas e terminar as sprints em cima da hora.
- **Vitor:** acumular mudanças locais sem fazer commit e abrir PR.
- **Pedro:** deixar decisões registradas em issues em aberto e sem responsável.

### Continuar

- **Isabella e Pedro:** validar o protótipo com o cliente antes de programar.
- **Ian:** registrar cada mudança no histórico.
- **Luis:** manter as reuniões com Makio gravadas.
- **Luan:** validar o andamento com Makio e organizar as issues por participante.
- **Vitor:** seguir o protótipo do Figma.

### Relação com os resultados da Sprint 7

| Encaminhamento da retrospectiva | Evidência ou resultado posterior registrado | Leitura |
|---|---|---|
| Não confundir validação do cliente com DoD | Em 15/11, Makio concluiu as tarefas do roteiro da Sprint 7 em celular sem instrução; a ata registra expressamente que isso não substitui a DoD. Em 16/11, 6 dos 12 RFs da Sprint 7 estavam concluídos pela DoD; os demais voltaram para “em andamento” por falta de evidências de RNF03/RNF16. | **Princípio mantido.** A validação e a conclusão pela DoD foram registradas separadamente. |
| Preparar issues e caixas da DoD desde o início; integrar telas com CI e `db:test` | O processo passou a usar linhas `Requisitos:` e caixas `DoD RFxx` nos modelos de issue, conforme a seção 13.7. Os workflows `sistema` associados aos commits `a2fcea6` (16/11) e `7b6b1f9` (24/11) terminaram com sucesso. | **Há evidência de automação e CI por versão.** Isso não demonstra, por si só, que todos os RFs ou RNFs passaram pela DoD. |
| Combinar contratos de API e iniciar a integração sem esperar todo o back-end | A documentação disponível registra PRs e verificações de integração, mas não apresenta um registro explícito dos contratos de rota acordados no planejamento nem uma comparação que prove que as telas passaram a ser integradas em paralelo. | **Sem comprovação suficiente.** Não afirmar que a ação foi concluída. |
| Aplicar a DoR antes de iniciar histórias | A DoR da Sprint 6 passou a considerar o protótipo validado em 26/10; a validação foi registrada na ata e incorporada ao item D4. | **Evidência parcial de aplicação**, especialmente quanto ao protótipo; a retrospectiva também citou a confirmação de permissões. |
| Definir metas diárias/semanais, fazer commits frequentes e atribuir responsáveis | O quadro do GitHub Projects passou a registrar responsável por issue, e os registros de PR/CI mostram integração por commits. Não há, nas evidências consultadas, uma série de metas diárias/semanais que permita avaliar seu cumprimento. | **Responsáveis e integração rastreáveis; metas periódicas sem comprovação específica.** |
| Refinar histórias antes da sprint e encerrar sprints no prazo | O catálogo e o backlog foram organizados, mas as evidências consultadas não permitem concluir que o refinamento ocorreu sempre antes da sprint ou que todas as sprints foram encerradas sem atraso. | **Sem comprovação suficiente.** |
| Continuar prototipação validada, reuniões gravadas e histórico de mudanças | A validação do protótipo ocorreu antes da implementação; as reuniões com Makio e a retrospectiva têm gravações; as mudanças seguem registradas no histórico. Na validação de 15/11, Makio concluiu as tarefas previstas sem orientação e não pediu ajustes naquele encontro. | **Práticas mantidas e documentadas.** |

**Síntese:** a Sprint 7 mostra avanço na separação entre validação com o cliente, integração contínua e verificação da DoD. Também há evidências de issues com critérios automatizáveis, responsáveis e histórico. Entretanto, os registros disponíveis não comprovam todos os combinados — especialmente contratos de API, metas diárias/semanais e refinamento antecipado — e não autorizam declarar que todos os RFs foram concluídos. As referências são a [ata de 02/11](../00-atas/index.md#ata-de-02112026), a [ata de 15/11](../00-atas/index.md#ata-de-15112026), a [Definição de Pronto](../13-dor-dod/index.md) e as [evidências de CI](../00-evidencias/index.md#rastreabilidade-das-verificacoes-automatizadas-por-versao).

## Apresentação da Unidade 3 - 16/11/2026

Gravação da apresentação do projeto referente à Unidade 3 da disciplina.

<iframe width="100%" height="480" src="https://www.youtube.com/embed/7XBCg7caKd0" title="Apresentação da Unidade 3, 16/11/2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Apresentação final da Unidade 4

Gravação da apresentação final do projeto referente à Unidade 4 da disciplina.

[Abrir os slides da apresentação final](https://unbbr-my.sharepoint.com/:p:/r/personal/232014342_aluno_unb_br/Documents/Maes_Guerreiras_Apresentacao_Final.pptx?d=w96a8b5ef6fe94f29a770750588660913&csf=1&web=1&e=81tyJv) (PowerPoint no OneDrive da UnB).

<iframe width="100%" height="480" src="https://www.youtube.com/embed/FjapZGeY2pY" title="Apresentação final da Unidade 4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Rastreabilidade das verificações automatizadas por versão

As execuções abaixo identificam o commit avaliado. Elas comprovam a execução bem-sucedida dos
workflows e dos testes que estavam incluídos naquela versão; não significam, isoladamente, que todos
os critérios de aceitação ou RNFs do MVP foram atendidos.

| Data | Incremento/escopo | Commit na `main` | Resultado e alcance |
| :--- | :--- | :--- | :--- |
| 16/11/2026 | Merge do PR #82; versão de fechamento da Sprint 7 | [`a2fcea6`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/commit/a2fcea6) | Workflow `sistema` concluído com sucesso; inclui as verificações da aplicação e do banco. [Execução do CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/43969005599). |
| 24/11/2026 | Merge do PR #90; correção do saldo por categoria | [`7b6b1f9`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/commit/7b6b1f9) | Workflow `sistema` concluído com sucesso; a reconciliação registra 42/42 testes pgTAP de controle de acesso. [Execução do CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/45305751683). |

**Limite da evidência:** o CI demonstra que os testes presentes no commit passaram naquele ambiente.
A cobertura de cada RF deve continuar ligada aos seus critérios e RNFs na [DoD](../13-dor-dod/index.md),
e resultados ausentes devem permanecer como pendência, não como aprovação presumida.

