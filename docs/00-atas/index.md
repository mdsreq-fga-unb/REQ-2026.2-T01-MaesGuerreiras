# Atas de Reunião

!!! note "Caráter histórico"
    As atas registram o estado das decisões **no momento em que foram tomadas**. Pendências e encaminhamentos descritos aqui podem ter sido resolvidos posteriormente. O estado vigente de cada requisito, regra ou decisão está no [Catálogo de requisitos](../08-requisitos/index.md) e no [Histórico de evolução](../14-historico/index.md), não nas atas.

## Ata de 30/11/2026

**Participantes:** Isabella e Makio (representante do cliente).

**Pauta:**

- Revalidação das correções das issues [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/135) (RF29), [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/136) (RF30) e
  [#137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/137) (RF27), abertas na validação de 28/11.

### 1. Como foi feito

Teste baseado em tarefas na homologação, com os mesmos dados fictícios de 28/11 (turma **Teste RF30**,
**Participante Teste RF30** e as contas Educadora A, Educadora B e Coordenação) e uma turma nova,
**TESTE RF27**, com encontros só às terças e quintas. A equipe enviou o roteiro por WhatsApp e Makio
executou as tarefas numa segunda-feira, dia de encontro da turma Teste RF30, mandando capturas de tela e um
resumo. As tarefas 4 e 5 do roteiro (corrigir a chamada de 28/11) não foram executadas: a tela da chamada
só abre a chamada do dia, então não existe caminho para corrigir outra data. No resumo de Makio, os itens
1 a 4 correspondem às tarefas 1, 2, 3 e 6 do roteiro.

### 2. Resultado

| Tarefa | Critério | Resultado |
| :--- | :--- | :--- |
| 0. A Educadora A faz a chamada de hoje com o participante ausente | Preparação | Concluída. |
| 1. A Coordenação tenta abrir a chamada da TESTE RF27 numa segunda | CA-RF27-01 (#137) | Concluída: recusa "Hoje não é um dia de encontro cadastrado para esta turma (RN15)". |
| 2. A Coordenação justifica a falta de hoje | CA-RF29-01, 02 e 04 (#135) | Concluída: a janela pediu só o motivo da justificativa e salvou sem erro. A Frequência mostra 30/11 como falta justificada e zero faltas não justificadas. |
| 3. A Educadora B tenta corrigir a chamada de hoje | CA-RF30-02, outro usuário (#136) | Concluída: a janela se chama "Corrigir frequência" e a recusa "Voluntário só pode corrigir chamada realizada por ele próprio (RN17)" aparece dentro dela. Depois de Cancelar, a janela fechou e nada mudou. |
| 4 e 5. Corrigir a chamada de 28/11 (Educadora A fora do prazo; Coordenação em outra data) | CA-RF30-02, prazo, e CA-RF30-03, outra data | **Não executadas:** não há tela para corrigir outra data. |
| 6. A Coordenação consulta o histórico de alterações do participante | CA-RF30-05, CA-RF44-02 e 04 | Concluída: aparecem a correção de 28/11 (Presente → Falta, "Marcado errado pela educadora") e as justificativas de 28/11 e 30/11, cada uma com data e hora, autor, valor anterior e valor novo. |

### 3. Apontamentos

- A Frequência mostra uma presença em 29/11/2026, um domingo, na turma Teste RF30, que só tem encontros
  às segundas e quartas. Segundo Makio, é a chamada que ele abriu no domingo, antes da correção da #137.
  Hoje o sistema não abre chamada em dia sem encontro, então não é um defeito novo.
- A tela da chamada calcula a data de hoje em UTC: depois das 21h de Brasília, passa a considerar o dia
  seguinte.
- Makio também não consegue justificar ou corrigir a falta de um dia anterior: só a chamada de hoje abre.
  A RN16 prevê justificativa em qualquer dia e o CA-RF30-03 prevê correção pela Coordenação em qualquer data.

Aceite de Makio, com os motivos: "aceito a justificativa de falta e a correção da chamada como estão. A
coordenação e a educadora conseguem justificar, a falta aparece separada das não justificadas, a educadora
não mexe na chamada de outra pessoa e o histórico guarda quem alterou, quando e por quê."

### 4. Próximos passos

- Abrir uma issue para corrigir e justificar a frequência de um dia anterior (RN16, CA-RF30-02 fora do
  prazo e CA-RF30-03) e calcular a data de hoje no horário de Brasília. Enquanto ela estiver aberta, o
  RF29 e o RF30 ficam "em andamento".
- Marcar a caixa "DoD RF27" na [issue #65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/65).

## Ata de 28/11/2026

**Participantes:** Isabella e Makio (representante do cliente).

**Pauta:**

- Validação da justificativa de falta (RF29) e da correção da chamada (RF30), que ficaram fora das
  tarefas de 15/11 ([issue #98](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/98)).

### 1. Como foi feito

Teste baseado em tarefas na homologação, com dados fictícios criados para isso: a turma **Teste RF30**
e o **Participante Teste RF30**. Foram usadas três contas: Educadora A (Voluntário que registra a
chamada), Educadora B (outro Voluntário) e Coordenação. Antes das tarefas 2 a 4, a Educadora A
salvou o participante como Presente. A equipe enviou o roteiro por WhatsApp, Makio executou as
tarefas e cada resultado foi registrado em captura de tela.

### 2. Resultado

| Tarefa | Critério | Resultado |
| :--- | :--- | :--- |
| 1. A educadora corrige a própria chamada (Presente → Ausente) | CA-RF30-01 | Concluída. |
| 2. Outra educadora tenta corrigir | CA-RF30-02 (outro usuário) | Concluída: recusa "Voluntário só pode corrigir chamada realizada por ele próprio (RN17)" e nada mudou. |
| 3. A Coordenação tenta corrigir sem motivo | CA-RF30-04 | Concluída: recusa "A Coordenação deve informar o motivo da correção" e o participante continuou Presente. |
| 4. A Coordenação corrige com motivo | CA-RF30-03 (no mesmo dia) | Concluída: a janela fechou e a consulta de Frequência mostrou Ausente em 28/11. |
| 5a. A Coordenação justifica a falta | CA-RF29-01 | **Não concluída:** "Não foi possível registrar a justificativa de falta", com os dois campos de motivo preenchidos e também só com o motivo da falta. |
| 5b. A educadora que registrou a chamada justifica a falta | CA-RF29-01 e 02 | Concluída: "Falta justificada: Atestado médico" e 1 falta justificada na consulta de Frequência. |

### 3. Apontamentos

- A janela de correção não fecha quando há erro: o aviso fica atrás dela, escurecido, e só aparece
  depois de clicar em Cancelar (tarefas 2 e 3).
- Para o Voluntário, a janela de correção tem o título "Justificar falta".
- Para a Coordenação, a janela de justificativa mostra também o campo "Motivo da correção", e não
  fica claro se ele precisa ser preenchido.
- O motivo da correção ("Marcado errado pela educadora", tarefa 4) não aparece em nenhuma tela, e a
  falta continua "não justificada". Pela regra isso está certo, porque corrigir não é justificar.
- A chamada da turma Teste RF30, que tem encontros às segundas e quartas, abriu em 28/11, um sábado.

Makio enviou o resultado por WhatsApp e respondeu às perguntas da equipe sobre a rotina da associação:

- **Quem justifica as faltas:** normalmente são as educadoras voluntárias que recebem o atestado e
  justificam a falta, mas a Coordenação também pode justificar. A justificativa pode acontecer em
  qualquer dia, não só no dia do encontro. A regra [RN16](../08-requisitos/regras.md#rn16) passa a dizer
  isso ([MUD-092](../14-historico/index.md#mud-092)).
- **Encontros fora dos dias da turma:** nenhuma turma da associação tem encontro fora dos dias
  marcados. A abertura da chamada no sábado é, portanto, um defeito do RF27 (RN15).

### 4. Próximos passos

- Tarefa 6, em 29/11: a Educadora A e a Coordenação tentam corrigir a chamada de 28/11 (CA-RF30-02
  fora do prazo e CA-RF30-03 em outra data).
- A equipe confere no banco o histórico da correção da tarefa 4 (CA-RF30-05).
- Defeitos registrados nas issues [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/135) (RF29), [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/136) (RF30) e [#137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/137) (RF27).
  O RF29 e o RF30 voltam para "em andamento" ([MUD-092](../14-historico/index.md#mud-092)).

**Evidências:** [capturas das tarefas e da conversa](../00-evidencias/index.md#validacao-do-rf29-e-do-rf30-com-makio-28112026).

## Ata de 15/11/2026

**Participantes:** Isabella, Luan, Luis, Ian, Pedro, Vitor e Makio (representante do cliente).

**Pauta:**

- Validação das funcionalidades da Sprint 7 com Makio.
- Próximos passos.

### 1. Técnica usada: teste de usabilidade baseado em tarefas

A validação seguiu um **teste de usabilidade com protótipo**, também chamado de teste baseado em
tarefas. Na verificação e validação de requisitos, ele é uma forma de validação por prototipação:
o cliente usa a tela para confirmar se o requisito representado é o certo. O roteiro teve três
partes:

- **Cenários de tarefa:** Makio recebeu objetivos, como "cadastre a família da Maria José" e "faça
  a chamada de hoje", e não instruções de onde clicar.
- **Pensar em voz alta (think-aloud):** Makio dizia o que estava pensando enquanto usava a tela.
  Quem conduziu não explicou nada e só perguntou "o que você faria agora?".
- **Entrevista de encerramento (debriefing):** perguntas finais sobre as palavras usadas nas telas,
  campos que faltam e regras.

### 2. Resultado

Cada tarefa correspondia a um requisito da Sprint 7. Makio fez todas na versão para celular, sem
precisar de instrução de onde clicar:

| Tarefa | Requisitos | Resultado |
| :--- | :--- | :--- |
| Cadastrar a família da Maria José, começando pelo consentimento | RF42, RF14 | Concluída. Perguntado por que o consentimento vem antes do cadastro, Makio respondeu que é pela proteção de dados. |
| Cadastrar a Ana Clara, de 9 anos, como nova participante | RF16, RF18 | Concluída. |
| Criar uma turma de crochê com 20 vagas | RF20 | Concluída. |
| Inscrever a Ana Clara no crochê, que estava lotado (20 de 20), e depois em uma turma com vaga | RF23 | A inscrição na turma cheia ficou bloqueada; na turma com vaga, foi feita. |
| Entregar 12 pacotes de leite à Maria José | RF10 | Concluída; a tela mostrou o saldo atualizado. |
| Fazer a chamada do crochê de hoje | RF27, RF28 | Concluída. |
| Ver as faltas da Ana Clara no reforço | RF19, RF31 | Concluída; a ficha mostrou o cadastro, as turmas e os encontros com presença e falta. |

Na entrevista de encerramento, Makio disse que as telas são intuitivas e "super fáceis de
entender". Nenhum ajuste foi pedido na reunião. A justificativa de falta (RF29) e a correção de
frequência (RF30) não entraram nas tarefas.

### 3. Próximos passos

- Makio vai testar também a versão para computador e avisar a equipe se encontrar algum problema.
- A validação não substitui a DoD: os RFs da Sprint 7 só são concluídos depois da verificação da
  DoD ([issue #65](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/65)).

**Evidências:** [gravação da reunião](../00-evidencias/index.md#validacao-da-sprint-7-com-makio-15112026).

## Ata de 02/11/2026

**Participantes:** Isabella, Luan, Luis, Ian, Pedro, Vitor e Makio (representante do cliente).

**Pauta:**

- Teste, em homologação, das funcionalidades da Sprint 6.
- Próximos passos.

### 1. Teste das funcionalidades da Sprint 6

Makio testou em homologação todas as funcionalidades da Sprint 6: login (RF41), cadastro de
usuários e atribuição de perfil (RF39 e RF40), consentimentos e autorização de uso de imagem
(RF42), cadastro de categorias (RF11), cadastro e correção de doador (RF08), entrada de doação
(RF09) e consulta de saldo (RF12). As funcionalidades foram validadas sem ajustes novos: os
ajustes pedidos em 26/10 já tinham entrado na versão 2 do protótipo e nas telas.

Makio também testou e validou a tela de categorias.

### 2. Próximos passos

A próxima reunião com Makio será ao final da Sprint 7 (até 16/11/2026).

**Resultado da verificação de 02/11/2026:** a validação de Makio não substituiu a DoD. Naquela data, nenhum dos oito RFs da Sprint 6 havia sido concluído pela DoD, conforme a issue #35. Permaneciam pendentes testes automatizados por regra, CI vinculado ao commit, correção do aviso de doador duplicado e teste de registro de doação pela coordenadora sem ajuda. As verificações e mudanças posteriores estão no [Histórico de evolução](../14-historico/index.md) e nas fichas do [catálogo](../08-requisitos/index.md).

**Evidências:** [gravação da reunião](../00-evidencias/index.md#validacao-da-sprint-6-com-makio-02112026).

## Ata de 28/09/2026

**Participantes:** Isabella Lacerda Lima, Luan Ludry Souza, Luis Gustavo Lopes Oliveira, Ian
Pedersoli Barbosa, Pedro Henrique Gomes Rodrigues

**Pauta:**

1. Revisão do feedback recebido sobre os Requisitos Funcionais
2. Divisão do trabalho nos Requisitos Não Funcionais
3. Alinhamento da reunião do dia seguinte com o cliente (Makio)

### 1. Revisão do feedback dos Requisitos Funcionais

A equipe revisou o feedback recebido sobre os RFs, item por item, decidindo aceitar, aceitar
parcialmente ou não aceitar cada apontamento, e já ajustou o texto de boa parte dos requisitos
(agentes por RF, campos de cadastro, terminologia, glossário, regras de encerramento e
cancelamento). RF19 e RF20 (turma) ficaram pendentes, por dúvida sobre até onde o apontamento cruza para regra de negócio em vez de requisito funcional. RF12 e RF29 dependem de validação com a coordenação da associação. Isabella vai consolidar e reenviar o texto revisado para a equipe.
**Atualização posterior:** as pendências acima correspondem ao entendimento registrado nesta reunião. A evolução posterior dos requisitos está nas fichas do [RF12](../08-requisitos/index.md#rf12), [RF19](../08-requisitos/index.md#rf19), [RF20](../08-requisitos/index.md#rf20) e [RF29](../08-requisitos/index.md#rf29), com as decisões e suas datas no [Histórico de evolução](../14-historico/index.md).

### 2. Requisitos Não Funcionais

Por falta de tempo, os Requisitos Não Funcionais não foram revisados em conjunto nesta reunião; Isabella vai dividir essa parte entre a equipe.
*(Situação vigente: os RNFs foram revisados e estão publicados em [8.1 Requisitos não funcionais](../08-requisitos/rnf.md).)*

Os apontamentos da revisão por pares sobre RFs e RNFs, as decisões da equipe e os ajustes realizados ou justificativas estão no
[registro da revisão por pares](../00-evidencias/index.md#registro-da-revisao-por-pares).
A versão vigente dos requisitos está no [catálogo integrado](../08-requisitos/index.md).

### 3. Reunião com o cliente (Makio)

A avaliação do valor de negócio dos requisitos com Makio foi realizada em **25/09/2026**, e a
validação do escopo do MVP ocorreu em **28/09/2026**. As gravações estão disponíveis na página
de Evidências e Gravações: [avaliação do valor de negócio](../00-evidencias/index.md#avaliacao-do-valor-de-negocio-25092026)
e [validação do MVP](../00-evidencias/index.md#validacao-do-mvp-28092026).

## Ata de 22/09/2026

**Participantes:** Luan, Isabella, Vitor, Pedro, Luis, Ian

**Pauta:**

1. Revisão das correções apontadas pelo monitor
2. Mudanças no cronograma para a semana

### 1. Revisão das correções do monitor

A equipe revisou as correções apontadas pelo monitor. Os Requisitos Funcionais e Não Funcionais
(seção 8) já foram atualizados com as correções discutidas: separação de regras de negócio do
texto dos RFs, divisão do consentimento de dados e de uso de imagem em requisitos distintos,
reclassificação do RNF07 como Segurança e inclusão de um RNF específico para direito de imagem.

### 2. Mudanças de cronograma

A equipe discutiu, em conversa, as mudanças necessárias no cronograma para atender à issue #8,
sem decisões definitivas nesta reunião. A PR #12 já propõe essas correções (unificação da
cadência em sprints de 2 semanas, antecipação da CP7 para antes do registro de doações e do
cadastro de famílias, e inclusão de artefatos de Engenharia de Requisitos em cada sprint) e
segue aberta, pendente de revisão.
*(Situação vigente: o cronograma foi reestruturado nas sprints subsequentes. O planejamento atual está no [catálogo integrado de requisitos](../08-requisitos/index.md), com releases e sprints alinhadas à nova matriz de priorização.)*

## Ata de 26/10/2026

**Participantes:** Isabella, Luan, Luis, Ian, Pedro, Vitor e Makio (representante do cliente).

**Pauta:**

- Apresentação e validação do protótipo do MVP.
- Levantamento de ajustes e feedback complementar pelo WhatsApp.

### 1. Apresentação e avaliação do protótipo

A equipe apresentou o protótipo do MVP a Makio, que o aprovou com ajustes, detalhados nesta ata. Além da reunião, Makio explorou o protótipo e encaminhou feedbacks pelo WhatsApp.

Foram avaliados positivamente a identidade visual da associação, o fluxo de registro de doações em três passos, a unidade de medida vinculada à categoria e a apresentação das entradas, saídas e saldo. Makio também destacou a separação dos consentimentos por finalidade e a restrição da gestão de usuários e categorias à Coordenação.

### 2. Ajustes solicitados

Nos feedbacks enviados pelo WhatsApp, Makio solicitou:

- Disponibilizar uma forma de a Coordenação redefinir a senha de usuários.
- Apresentar os formulários de criação de usuário, doador e categoria.
- Mostrar mensagens de erro, incluindo senha incorreta e campos obrigatórios vazios.
- Apresentar a interface do perfil Voluntário e o comportamento ao tentar acessar uma área restrita à Coordenação.
- Apresentar um aviso para evitar cadastros duplicados de doadores e o registro de quem corrigiu seus dados.
- Posicionar o consentimento antes do cadastro de dados pessoais.
- Disponibilizar o registro de revogação da autorização de uso de imagem.
- Retirar o selo “Baixo” do saldo caso não exista uma regra definida para essa classificação.
- Preencher a data do registro de doação com o dia atual, incluir um botão de incremento (“+”) e não iniciar a quantidade em zero.
- Retirar da tela inicial os atalhos “Fazer chamada” e “Registrar saída” enquanto essas funcionalidades não estiverem disponíveis, evitando confusão durante os testes.

*(Situação vigente, 03/11/2026: os ajustes de tela foram aplicados na versão 2 do protótipo e nas telas da Sprint 6 (issue #32): formulários de usuário, doador e categoria; mensagens de erro; tela do Voluntário e aviso de acesso negado; aviso de doador duplicado e histórico de correções; consentimento antes do cadastro; revogação da imagem; saldo sem o selo "Baixo"; data de hoje, botão "+" e quantidade vazia na entrada; Início sem os atalhos de chamada e de saída. A redefinição de senha pela Coordenação virou o critério [CA-RF39-04](../08-requisitos/index.md#rf39), ainda a validar; o serviço correspondente não existe no back-end. O protótipo validado passa a contar no item D4 da [DoR da Sprint 6](../13-dor-dod/index.md).)*

**Evidências:** [vídeo da reunião e feedbacks pelo WhatsApp](../00-evidencias/index.md#avaliacao-do-prototipo-26102026) · [protótipo no Figma](../00-evidencias/index.md#prototipo-no-figma).
