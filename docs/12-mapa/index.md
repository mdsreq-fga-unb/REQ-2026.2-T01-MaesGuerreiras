# 12. Mapa de histórias

O mapa organiza os requisitos pela **jornada** de cada persona. É uma **visão** do catálogo: mostra
só o ID e o nome de cada item. A release de cada requisito é um atributo da ficha no
[catálogo](../08-requisitos/index.md); ao mudar uma release, atualize a ficha e este mapa no mesmo
commit.

## 12.1 Personas e objetivos

As personas foram definidas a partir das conversas com Makio, do questionário respondido pela coordenação e da validação de 28/09/2026.

**Como os papéis foram confirmados.** A equipe não conversou diretamente com as voluntárias de
atendimento nem com as educadoras. Quem fala pela associação é Makio, que trabalha lá toda semana,
valida em nome dela e repassa à coordenação o que foi validado
([1.6](../01-visao-produto/index.md#16-mapa-de-stakeholders)). Por ele ficaram confirmados:

- **Voluntário e Coordenação registram doações e fazem a chamada.** Makio aprovou no protótipo os
  perfis de cada tela e testou em homologação as funções dos dois perfis
  ([ata de 26/10](../00-atas/index.md#ata-de-26102026), [ata de 02/11](../00-atas/index.md#ata-de-02112026)
  e [ata de 15/11](../00-atas/index.md#ata-de-15112026)), o que atende o item D3 da DoR.
- **Quem justifica as faltas:** normalmente a educadora voluntária, que recebe o atestado; a
  Coordenação também pode, em qualquer dia ([ata de 28/11](../00-atas/index.md#ata-de-28112026), RN16).

Para compensar a falta de contato direto, as validações usam tarefas da rotina real ("faça a chamada
de hoje", "justifique a falta") executadas por Makio, e a coordenação aponta defeitos por ele. O
limite que permanece: o tempo e a facilidade de uso no celular ainda não foram medidos com uma
educadora ou uma voluntária usando o sistema sem ajuda.

| Persona | Perfil no sistema ([8.3](../08-requisitos/glossario.md)) | Quem é | Objetivos |
|---|---|---|---|
| **Coordenadora** | Coordenação | Responsável pela associação; decide quem usa o sistema e presta contas aos apoiadores. | Saber o que entrou, o que há disponível e para onde foi cada doação. Garantir que nenhum dado de família seja usado sem consentimento. Mostrar o impacto da associação aos apoiadores. |
| **Voluntária de atendimento** | Voluntário | Recebe as doações e atende as famílias (por exemplo, na Sacola Verde). | Registrar o recebimento sem atrasar o atendimento. Encontrar a família rapidamente. Entregar só o que está disponível. |
| **Educadora voluntária** | Voluntário | Conduz oficinas e o Reforço Escolar. | Fazer a chamada no próprio dia, pelo celular, sem lista em papel. Saber quem está faltando para avisar a coordenação a tempo. |
| **Visitante ou apoiador** | Público (sem login) | Comunidade, doadores e parceiros. | Saber o que a associação faz, quando há atividades e o que doar. Falar com a associação sem precisar ir até lá. |

## 12.2 Jornadas e releases

Na horizontal ficam as **atividades** de cada persona, na ordem em que acontecem no trabalho.
Embaixo de cada atividade ficam os requisitos que a apoiam. Na vertical, as **releases** recortam
conjuntos que permitem concluir um objetivo da persona de ponta a ponta.

![Mapa de histórias: atividades de cada jornada na horizontal, releases em faixas e um cartão por requisito com a situação em 29/11/2026](../assets/mapa-historias.png)

*Situação dos cartões em 29/11/2026 (✔ concluída · ● em andamento · ○ não iniciada). A situação vigente de
cada requisito está no [catálogo](../08-requisitos/index.md); as tabelas abaixo trazem os links.*

Legenda das releases:

- **R1 – A doação chega à família:** a coordenadora e a voluntária registram uma doação e a entregam a uma família cadastrada com consentimento (cenário de destinação à família do RF10, usando RF14). Inclui o **RF12** (consultar saldo), planejado para a R3 e entregue na Sprint 6: cálculo e tela foram testados por Makio em homologação ([ata de 02/11](../00-atas/index.md#ata-de-02112026)) e concluídos pela DoD em 16/11.
- **R2 – A educadora faz a chamada:** uma educadora (ou coordenadora) faz a chamada de uma turma e as faltas ficam registradas e justificadas; com as turmas do RF20 disponíveis nesta release, habilita-se também o cenário condicional do RF10 de destinar itens para uso interno de uma turma.
- **R3 – Completar os fluxos e manter os cadastros em dia:** lista de espera, consulta de inscritos, atualizações, inativações e cancelamentos, sem perder histórico.
- **R4 – Prestar contas e proteger dados:** relatórios, painel e LGPD avançada.
- **Trilha paralela (CP1):** portal institucional, que não depende dos outros módulos.

R1 e R2 formam o **MVP**: os 19 requisitos escolhidos pela [matriz](../10-mvp/index.md#104-matriz-que-leva-a-escolha-do-mvp)
mais o RF12, que não é do MVP pela matriz (complemento), mas foi entregue junto com a R1. Desde
31/10/2026, as releases seguem a matriz.

**As fatias já são utilizáveis? (situação em 29/11/2026)**

| Release | Concluídos | O que falta para a persona concluir a jornada |
| :--- | :---: | :--- |
| R1 – A doação chega à família | 9 de 10 | RF14 (cadastrar família): falta o RNF16, conexão instável. Sem ele, a destinação usa famílias já cadastradas |
| R2 – A educadora faz a chamada | 5 de 10 | RF16 e RF19 (participantes), RF27 e RF28 (chamada) e RF31 (frequência): faltam o RNF16 ou a medição do RNF03 ([13.8](../13-dor-dod/index.md#138-reconciliacao-da-dod-27112026)). RF29 e RF30 aguardam nova validação com Makio depois das correções das issues [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/135) e [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/136) |

As duas jornadas do MVP funcionam em homologação, com dados fictícios, mas ainda não estão completas pela
DoD. A situação de cada requisito muda pela automação ([13.7](../13-dor-dod/index.md#137-como-a-situacao-e-atualizada)).

### Jornada A – Fazer a doação chegar às famílias {#jornada-a}

*Personas: Coordenadora e Voluntária de atendimento*

| Release | A1 Dar acesso à equipe | A2 Receber doações | A3 Acolher a família | A4 Distribuir itens | A5 Manter cadastros | A6 Prestar contas |
|---|---|---|---|---|---|---|
| **R1** | [RF41](../08-requisitos/index.md#rf41) Autenticar<br>[RF39](../08-requisitos/index.md#rf39) Cadastrar usuário<br>[RF40](../08-requisitos/index.md#rf40) Atribuir perfil | [RF11](../08-requisitos/index.md#rf11) Cadastrar categoria<br>[RF08](../08-requisitos/index.md#rf08) Cadastrar doador<br>[RF09](../08-requisitos/index.md#rf09) Registrar entrada | [RF42](../08-requisitos/index.md#rf42) Registrar consentimento<br>[RF14](../08-requisitos/index.md#rf14) Cadastrar família [RF12](../08-requisitos/index.md#rf12) Consultar saldo<br>[RF10](../08-requisitos/index.md#rf10) Registrar destinação à família *(usa o saldo do RF12)* | | |
| **R2** | | | [RF16](../08-requisitos/index.md#rf16) Cadastrar participante<br>[RF18](../08-requisitos/index.md#rf18) Vincular à família | [RF10](../08-requisitos/index.md#rf10) Registrar destinação a turma *(cenário condicional: depende do RF20)* | | |
| **R3** | | | | | [RF15](../08-requisitos/index.md#rf15) (a) Atualizar família<br>[RF15](../08-requisitos/index.md#rf15) (b) Inativar família<br>[RF17](../08-requisitos/index.md#rf17) (a) Atualizar participante<br>[RF17](../08-requisitos/index.md#rf17) (b) Inativar participante | |
| **R4** | | | | | | [RF33](../08-requisitos/index.md#rf33) Relatório de doações recebidas<br>[RF34](../08-requisitos/index.md#rf34) Relatório de doações distribuídas<br>[RF36](../08-requisitos/index.md#rf36) Relatório de famílias<br>[RF38](../08-requisitos/index.md#rf38) Exportar relatório<br>[RF37](../08-requisitos/index.md#rf37) Painel de indicadores |

### Jornada B – Garantir que as crianças frequentem as atividades {#jornada-b}

*Personas: Educadora voluntária e Coordenadora*

| Release | B1 Montar turmas | B2 Inscrever participantes | B3 Fazer a chamada | B4 Ajustar a chamada | B5 Acompanhar faltas |
|---|---|---|---|---|---|
| **R2** | [RF20](../08-requisitos/index.md#rf20) Cadastrar turma | [RF23](../08-requisitos/index.md#rf23) Inscrever<br>[RF19](../08-requisitos/index.md#rf19) Buscar participante | [RF27](../08-requisitos/index.md#rf27) Abrir chamada<br>[RF28](../08-requisitos/index.md#rf28) Registrar frequência | [RF29](../08-requisitos/index.md#rf29) Justificar falta<br>[RF30](../08-requisitos/index.md#rf30) (a) Corrigir no mesmo dia<br>[RF30](../08-requisitos/index.md#rf30) (b) Corrigir com motivo | [RF31](../08-requisitos/index.md#rf31) Consultar frequência |
| **R3** | [RF21](../08-requisitos/index.md#rf21) Atualizar turma<br>[RF22](../08-requisitos/index.md#rf22) Encerrar turma | [RF24](../08-requisitos/index.md#rf24) Cancelar inscrição<br>[RF25](../08-requisitos/index.md#rf25) Lista de espera<br>[RF26](../08-requisitos/index.md#rf26) Consultar inscritos | | | |
| **R4** | | | | | [RF32](../08-requisitos/index.md#rf32) Sinalizar faltas<br>[RF35](../08-requisitos/index.md#rf35) Relatório de frequência |

### Jornada C – Conhecer e apoiar a associação (trilha paralela) {#jornada-c}

*Persona: Visitante ou apoiador; a Coordenadora mantém o conteúdo*

| Release | C1 Conhecer a associação | C2 Ver a agenda | C3 Saber o que doar | C4 Falar com a associação |
|---|---|---|---|---|
| **Trilha CP1** | [RF01](../08-requisitos/index.md#rf01) Publicar conteúdo<br>[RF02](../08-requisitos/index.md#rf02) Atualizar conteúdo | [RF03](../08-requisitos/index.md#rf03) Cadastrar atividade<br>[RF04](../08-requisitos/index.md#rf04) Atualizar atividade<br>[RF05](../08-requisitos/index.md#rf05) Consultar agenda | [RF13](../08-requisitos/index.md#rf13) Publicar itens necessários | [RF06](../08-requisitos/index.md#rf06) Enviar contato<br>[RF07](../08-requisitos/index.md#rf07) Consultar contatos |

### Jornada D – Proteger os dados das famílias {#jornada-d}

*Persona: Coordenadora*

| Release | D1 Responder ao titular | D2 Auditar alterações |
|---|---|---|
| **R4** | [RF43](../08-requisitos/index.md#rf43) Solicitação de exclusão<br>[RF45](../08-requisitos/index.md#rf45) Consultar autorização de imagem | [RF44](../08-requisitos/index.md#rf44) Histórico de alterações |

O registro do consentimento ([RF42](../08-requisitos/index.md#rf42)) fica na Jornada A, em "Acolher a família", porque acontece no momento do cadastro (RN19).
