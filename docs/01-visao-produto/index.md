# Visão do Produto

Esta página reúne, em seções, tudo o que descreve o produto e o projeto: o cliente e o problema,
a solução, a intervenção social, o processo, a Engenharia de Requisitos, o cronograma e a equipe.
Os requisitos ficam no [catálogo integrado](../08-requisitos/index.md).

[1 · Cenário](#1-cenario-atual-do-cliente-e-do-negocio) ·
[2 · Solução](#2-solucao-proposta) ·
[3 · Intervenção social](#3-intervencao-social) ·
[4 · Estratégias](#4-estrategias-de-engenharia-de-software) ·
[5 · Engenharia de Requisitos](#5-engenharia-de-requisitos) ·
[6 · Cronograma](#6-cronograma-e-entregas) ·
[7 · Equipe](#7-interacao-entre-equipe-e-cliente)

## 1. Cenário Atual do Cliente e do Negócio

### 1.1 Identificação do Cliente/Parceiro

- **Nome:** Associação Mães Guerreiras da Cidade Estrutural 
- **Tipo:** Associação comunitária sem fins lucrativos, mantida integralmente por trabalho voluntário.
- **Representante:** Makio Augusto Cândido, voluntário. É o único contato direto da equipe com a
  associação e valida em nome dela tudo o que a equipe entrega: escopo, prioridades, perfis de acesso,
  regras de negócio, uso de dados pessoais e cada funcionalidade.
- **Coordenação:** Daiane (coordenadora), Maria Guerra (presidente) e as coordenadoras Luzia, Liz e
  Cleide. Makio trabalha na associação uma vez por semana e repassa à coordenação tudo o que valida. Se
  a coordenação encontra algum defeito, avisa o Makio, e ele traz o retorno para a equipe. Só a
  autorização para usar dados reais fica com a coordenação, também por meio do Makio. O papel de
  cada pessoa no projeto está no [mapa de stakeholders](#16-mapa-de-stakeholders).
- **Forma de contato:** Telefone, WhatsApp e Instagram institucional
  (@maesguerreiras_df).
- **Vínculo com o projeto:** cliente real e parte interessada principal.

### 1.2 Introdução ao Negócio e Contexto

A Associação Mães Guerreiras da Cidade Estrutural nasceu em 2019 da mobilização de mães em situação de vulnerabilidade da comunidade de Santa Luzia, na Cidade Estrutural (DF), região marcada pela ausência de saneamento básico, água potável e infraestrutura urbana. A associação é mantida por cerca de 35 voluntárias e voluntários (não há funcionários contratados) e é conduzida por uma presidente,
Maria Guerra, e por um grupo de coordenadoras responsáveis pelas diferentes frentes de atuação.
A associação atua praticamente de domingo a domingo, com ações organizadas em quatro eixos:
educação e capacitação, segurança alimentar, convivência e bem-estar, e geração de renda. Na doação
de alimentos, já foram atendidas mais de mil famílias da comunidade.

#### Educação e capacitação

- **Reforço Escolar:** Às terças e sextas-feiras, das 8h30 às 10h30 e das 14h30 às 16h30, em Português e
  Matemática, para alunos do Ensino Fundamental e Médio.
- **Informática Básica:** Curso gratuito de 60 horas com emissão de certificado, realizado no laboratório de informática mantido em parceria com os programas Computadores para Inclusão e Programando o Futuro (Ministério das Comunicações). Está temporariamente suspenso, aguardando a organização do segundo andar da sede.

#### Segurança alimentar

- **Sacola Verde (entrega de verduras):** Às quintas-feiras e aos domingos, das 14h30 às 15h30, com apoio da CEASA-DF. O atendimento é organizado por ordem de chegada, com entrega de senhas.
- **Doação de sopa e cozinha solidária:** Às quartas-feiras, com apoio da ASFA, voltada a pessoas em situação de vulnerabilidade.
- **Doação de mantimentos e cestas básicas:** Cestas básicas, frangos, peixes e pães, distribuídos ocasionalmente e avisados no grupo de WhatsApp. Como não há doadores fixos, não existe data definida para as distribuições.

#### Convivência, cultura e bem-estar

- **Domingo Recreativo:** Realizado em dois domingos por mês, reúne em média 80 crianças, com futebol, pintura, café da manhã e almoço. Para alcançar mais crianças, a associação faz um rodízio mensal entre os grupos. Sua realização depende do recebimento de doações.
- **Futebol:** Aos domingos pela manhã, voltado ao desenvolvimento físico e ao trabalho em equipe. É a única atividade que não é divulgada nas redes sociais.
- **Carimbó:** Grupo de voluntárias que ensaia uma vez por semana e se apresenta quando a associação é convidada e dispõe de recursos para participar.
- **Yoga e Hitbox:** Yoga às segundas-feiras e hitbox às quartas-feiras, das 9h às 10h, voltados à saúde e ao bem-estar das mulheres da comunidade.
- **Roda de Conversa com psicólogo:** Aos sábados, das 15h às 16h, conduzida por estudantes de Psicologia da UDF, com foco em escuta e acolhimento das mães.
- **Oficinas com mulheres e atividades com idosos:** Encontros de aprendizado, convivência e valorização das pessoas idosas da comunidade.

#### Geração de renda

- **Crochê e bordado:** Oficina voltada à autoestima e à geração de renda extra das mães. Está temporariamente suspensa, aguardando equipamentos ou recursos para a compra de materiais.

#### Como a associação se organiza hoje

Toda a gestão é feita de forma manual: cadernos de doações, cadastro das famílias em um computador da sede (nome, idade, endereço e telefone) e chamada em papel. Os problemas que isso gera estão na seção [1.4](#14-identificacao-da-oportunidade-ou-problema).

A comunicação interna acontece por reuniões presenciais e grupos de WhatsApp, e a divulgação para a comunidade é feita pelo Instagram (@maesguerreiras_df), pelo Facebook, por panfletos e por cartões de divulgação. A associação conta ainda com parceiros institucionais como CEASA-DF, ASFA, UDF e os programas federais Computadores para Inclusão e Programando o Futuro.

### 1.3 Rich Picture

![Rich Picture da Associação Mães Guerreiras da Cidade Estrutural](../assets/rich-picture.jpg)

*Como ler:* a Rich Picture é uma representação informal do cenário atual da associação, antes do
sistema. Mostra quem participa (famílias, coordenação e voluntariado, doadores e parceiros), por onde
a informação circula hoje (Instagram, WhatsApp e cadernos) e, em vermelho, os problemas que motivam o
projeto. Ela não mostra o que o sistema faz nem quem o usa: isso está no diagrama de contexto abaixo.

#### Diagrama de contexto {#diagrama-de-contexto}

![Diagrama de contexto do sistema Mães Guerreiras](../assets/representacao/diagrama-de-contexto.svg)

*Como ler:* a caixa do centro é o sistema entregue no MVP (a área restrita). As setas cheias são quem
o usa e os serviços de que ele depende. As caixas tracejadas ficam de fora: o Visitante usa o portal
e a agenda pública, que não fazem parte do MVP ([10.2](../10-mvp/index.md)); famílias e doadores têm
os dados registrados pela Voluntária ou pela Coordenação, mas não acessam; os parceiros recebem
relatórios, também fora do MVP. A educadora voluntária usa o perfil Voluntário.

*Situação:* proposta da equipe em 15/11/2026, a conferir na retrospectiva da Sprint 7 e a mostrar ao
Makio. Depois da conferência, a versão mantida pela equipe passa a ser a do FigJam
(ver [5.5](#55-representacao-dos-requisitos)).

### 1.4 Identificação da Oportunidade ou Problema

A associação tem uma operação consolidada, parceiros institucionais reconhecidos e alcance real na
comunidade, mas toda a sua gestão depende de registros manuais que se perdem. Isso gera problemas
concretos:

- As doações de itens (alimentos, roupas, brinquedos e cestas básicas) são anotadas em cadernos e,
  por falta de tempo, nem sempre são registradas: parte do que entra e do que é distribuído
  simplesmente não fica documentado;
- Não existe nenhum relatório organizado: a associação não sabe dizer com precisão quanto recebeu
  por mês, por campanha, quantas doações chegaram nem quais tipos de itens foram distribuídos;
- Sem esses números, a prestação de contas a parceiros como CEASA-DF, ASFA e UDF depende da
  memória das coordenadoras, e a associação perde argumentos concretos para conquistar novos
  apoiadores e patrocinadores;
- O cadastro das famílias existe em um computador da sede, mas não se conecta ao controle de
  presença nem ao registro das doações distribuídas;
- A chamada das crianças no Reforço Escolar, no futebol e no Domingo Recreativo é feita em papel, e
  a regra de liberar a vaga após 3 faltas sem justificativa depende de conferência manual;
- O atendimento da Sacola Verde é organizado por ordem de chegada com entrega de senhas, sem
  registro de quem foi atendido em cada distribuição;
- A comunidade não tem onde consultar o que está ativo: atividades suspensas (Informática Básica e
  Crochê e Bordado) e atividades que dependem de doação (Domingo Recreativo) se misturam às
  demais nas redes sociais;
- Informações institucionais dependem de Stories e destaques do Instagram, de panfletos e de
  cartões, e as vagas em novas turmas são divulgadas apenas nos grupos de WhatsApp, alcançando
  quem já está próximo da associação.


### 1.5 Desafios do Projeto

Os riscos que decorrem destes desafios, e como são tratados, estão em [2.6](#26-viabilidade-da-proposta).

- A coordenação tem baixa familiaridade com ferramentas digitais além do WhatsApp e das redes
  sociais: se o registro de uma doação não for mais rápido que anotar no caderno, a ferramenta não
  será adotada;
- São cinco coordenadoras com responsabilidades diferentes, o que exige controle de acesso por
  perfil em vez de um único login compartilhado;
- O sistema tratará dados pessoais de famílias em situação de vulnerabilidade (nome, idade,
  endereço e telefone), o que exige cuidado com privacidade e conformidade com a LGPD;
- O projeto é conduzido em regime pro bono, sem orçamento, o que restringe hospedagem, domínio
  e demais serviços às alternativas gratuitas;
- A associação tem muitas frentes e um calendário semanal cheio, e a disponibilidade das voluntárias
  para validar entregas é limitada: as validações precisam ser curtas;
- O escopo levantado é ambicioso para um semestre, sendo necessário priorizar rigorosamente o que
  entra no MVP.

### 1.6 Mapa de Stakeholders

Para diferenciar o poder de decisão de cada stakeholder dos efeitos que a implantação produzirá sobre ele, o mapa considera três dimensões: poder de decisão, impacto sofrido pela implantação e participação esperada na Engenharia de Requisitos.

| Stakeholder | Relação com a solução | Interesse principal | Poder de decisão | Impacto sofrido | Participação esperada na Engenharia de Requisitos |
| --- | --- | --- | --- | --- | --- |
| Daiane (coordenação) | Coordenadora da associação | Garantir que a solução represente a associação e apoie a captação de parcerias | Alto | Alto | Não fala diretamente com a equipe: recebe de Makio o que ele validou e, se encontra algum defeito, avisa a ele, que traz o retorno para a equipe |
| Makio Augusto Cândido | Representante do cliente e ponte de comunicação entre a equipe e a associação | Validar o escopo, as prioridades e as entregas do projeto | Alto | Médio | Único contato direto da equipe: participa das reuniões, trabalha na associação uma vez por semana e repassa à coordenação o que valida. **Valida**, em nome da associação, o escopo (inclusive o MVP), a ordem de prioridade, os perfis de acesso, as regras de negócio, o uso de dados pessoais e cada entrega. A autorização para usar dados reais fica com a coordenação ([6.4](#64-portao-de-liberacao-para-uso-real)) |
| Demais coordenadoras (Luzia, Liz e Cleide) | Usuárias diretas do painel administrativo | Registrar doações, cadastros e presença de forma rápida, com acesso conforme suas responsabilidades | Médio | Alto | Avaliam as funcionalidades das suas atividades quando Makio as apresenta na associação; regras e processos chegam à equipe pelo relato dele |
| Voluntárias e voluntários | Usuários diretos do painel administrativo e apoiadores das atividades | Saber onde ajudar e registrar as atividades que conduzem | Baixo | Médio | Podem testar as funcionalidades que operam, como a chamada feita por uma educadora voluntária (Sprint 7), quando Makio organiza o teste na associação; as demais necessidades chegam pelas coordenadoras, por meio dele |
| Famílias beneficiárias | Pessoas impactadas pela solução e usuárias do portal público | Saber o que está ativo, como participar e ser atendidas com organização | Baixo | Alto | Não participarão diretamente das atividades de Engenharia de Requisitos. A coordenação as representa e leva a elas o que as afeta (cadastro, consentimento, uso de imagem), trazendo o retorno antes de o registro se tornar obrigatório |
| Doadores de itens — pessoas e comércios | Usuários do portal público | Doar de forma simples e consultar as necessidades da associação | Baixo | Médio | Não participarão das atividades de Engenharia de Requisitos; suas necessidades relacionadas ao portal serão apresentadas pela coordenação |
| Parceiros institucionais — CEASA-DF, ASFA, UDF, Computadores para Inclusão e Programando o Futuro | Apoiadores institucionais e consumidores de relatórios | Acompanhar o impacto do apoio concedido | Baixo | Médio | Não participarão das atividades de Engenharia de Requisitos; suas necessidades de relatórios e prestação de contas serão apresentadas pela coordenação |
| Equipe de desenvolvimento | Responsável pela construção do produto | Entregar uma solução viável, simples de usar e de qualidade | Médio, restrito às decisões técnicas | Alto | Elicitará, analisará, documentará, verificará e atualizará os requisitos, além de implementar a solução |

**Quem decide o quê.** Makio valida sozinho, em nome da associação, o escopo, a ordem de prioridade,
os perfis de acesso, as regras de negócio, o uso de dados pessoais e as entregas; por isso "MVP
validado" quer dizer escopo do MVP aprovado por ele (validação de 28/09/2026 e revisões seguintes).
Não há uma segunda confirmação da coordenação: Makio repassa a ela o que validou e, se a coordenação
encontra algum defeito, avisa o Makio, que traz o retorno. A equipe registra esse retorno em ata e o
trata como qualquer achado da validação ([7.3](#73-processo-de-validacao)). Na DoR, a validação de
Makio atende o item D3 (perfil confirmado) e o D9 (comportamento confirmado).

A única decisão que fica com a coordenação é a autorização para usar dados reais de doadores, famílias
e participantes, no [portão de liberação](#64-portao-de-liberacao-para-uso-real). Como a equipe não
fala diretamente com ela, Makio leva o pedido e traz a resposta, que a equipe registra em ata.

### 1.7 Segmentação de "Clientes" (usuários da plataforma)

Os públicos foram segmentados conforme a forma como utilizarão, validarão ou serão impactados pela plataforma. Um mesmo stakeholder pode pertencer a mais de um segmento quando possuir diferentes relações com a solução.

| Segmento | Integrantes | Relação com a solução |
| --- | --- | --- |
| Usuários diretos do painel administrativo | Daiane, as demais coordenadoras e voluntárias e voluntários autorizados | As coordenadoras registrarão doações, cadastros e presença, com acessos compatíveis com suas responsabilidades. Os voluntários consultarão onde e quando poderão ajudar e registrarão as atividades que conduzirem |
| Usuários do portal público | Famílias beneficiárias, doadores de itens, pessoas da comunidade, comércios e potenciais apoiadores | As famílias consultarão as atividades disponíveis e as formas de participação. Os doadores consultarão as necessidades da associação e as informações para entrega de alimentos, roupas, brinquedos e mantimentos |
| Pessoas apenas impactadas | Mães, crianças, pessoas idosas e demais moradores de Santa Luzia que participam das atividades ou recebem doações, mas não utilizarão diretamente a plataforma | Serão beneficiados pela melhoria na organização dos cadastros, das inscrições, da presença, das doações e dos atendimentos |
| Parceiros que consomem relatórios | CEASA-DF, ASFA, UDF, Computadores para Inclusão, Programando o Futuro e potenciais patrocinadores | Receberão informações e relatórios sobre as atividades realizadas, as doações registradas e o impacto do apoio concedido |

Quem valida o produto está no [mapa de stakeholders](#16-mapa-de-stakeholders). As personas usadas para organizar os requisitos estão no [mapa de histórias](../12-mapa/index.md).

## 2. Solução Proposta

### 2.1 Objetivo Geral do Produto

O objetivo do produto é substituir os controles manuais da Associação Mães Guerreiras (cadernos de
doações, cadastro isolado no computador da sede e listas de chamada em papel) por uma plataforma
web simples, que registre as doações de itens recebidas e distribuídas, o cadastro das
famílias e a presença nas atividades, e que transforme esses registros em relatórios de impacto capazes
de sustentar a prestação de contas aos parceiros. A plataforma oferece ainda um canal institucional
próprio, onde a comunidade encontra a agenda atualizada das atividades, sua situação atual e as formas
de apoiar a associação.

### 2.2 Objetivos Específicos (OE) do Produto

- **OE1:** Apresentar de forma permanente e acessível as atividades da associação, com dias, horários e
  situação atual, além das formas de doar e de fazer parte;
- **OE2:** Substituir o registro em caderno pelo registro digital das doações de itens recebidas
  e distribuídas;
- **OE3:** Centralizar o cadastro das famílias e as inscrições nas atividades, permitindo que uma mesma
  família participe de várias frentes;
- **OE4:** Digitalizar a chamada das atividades e apoiar a regra de frequência já praticada pela
  coordenação;
- **OE5:** Gerar relatórios de impacto para prestação de contas aos parceiros e captação de novos
  apoiadores;
- **OE6:** Organizar o acesso ao painel administrativo por perfil, protegendo os dados pessoais das
  famílias atendidas.

### 2.3 Características de Produto

A solução proposta para a Associação Mães Guerreiras deverá contemplar, de forma preliminar, as
seguintes características, mapeadas com os Objetivos Específicos do Produto:

| ID | Característica de Produto (CP) | Descrição resumida | VN | Valor de negócio (VN) principal |
| :--- | :--- | :--- | :--- | :--- |
| CP1 | Portal institucional e agenda de atividades | Disponibilização das informações institucionais e das atividades da associação. | VN1 | Centralização das informações destinadas à comunidade e aos apoiadores. |
| CP2 | Registro de doações de itens | Gestão das doações de itens recebidas e distribuídas. | VN2 | Redução de registros de doações não realizados e maior visibilidade sobre os itens recebidos e distribuídos. |
| CP3 | Cadastro de famílias e participantes | Gestão dos dados das famílias e participantes atendidos. | VN3 | Centralização dos dados atualmente mantidos de forma isolada. |
| CP4 | Inscrição em atividades e organização do atendimento | Gestão das inscrições e dos atendimentos nas atividades. | VN4 | Organização e rastreabilidade dos atendimentos realizados. |
| CP5 | Chamada digital e controle de frequência | Gestão da frequência dos participantes nas atividades. | VN5 | Redução da conferência manual de presença e apoio à aplicação da regra de faltas. |
| CP6 | Relatórios e indicadores de impacto | Acompanhamento dos resultados e indicadores da associação. | VN6 | Apoio à prestação de contas e à captação de novos apoiadores. |
| CP7 | Perfis de acesso e proteção de dados | Controle de acesso e proteção dos dados tratados pela solução. | VN7 | Proteção dos dados das famílias atendidas e conformidade com a LGPD. |

O quadro a seguir apresenta a contribuição de cada característica para os Objetivos Específicos (OE1 a
OE6) definidos na seção anterior.

| ID | Característica de Produto (CP) | Contribuição principal (OE) | Contribuição secundária (OE) |
| :--- | :--- | :--- | :--- |
| CP1 | Portal institucional e agenda de atividades | OE1 | OE5 |
| CP2 | Registro de doações de itens | OE2 | OE5 |
| CP3 | Cadastro de famílias e participantes | OE3 | OE6 |
| CP4 | Inscrição em atividades e organização do atendimento | OE3 | — |
| CP5 | Chamada digital e controle de frequência | OE4 | OE5 |
| CP6 | Relatórios e indicadores de impacto | OE5 | — |
| CP7 | Perfis de acesso e proteção de dados | OE6 | — |

### 2.4 Tecnologias a Serem Utilizadas

A tabela a seguir apresenta a stack tecnológica definida para a construção da plataforma.

| Camada | Tecnologia | Função |
| :--- | :--- | :--- |
| Frontend + parte do backend | **Nuxt.js** | Interface pública, painel administrativo, server routes (Nitro) para API |
| Banco de dados + autenticação | **Supabase** | PostgreSQL, login da coordenação, storage de imagens |
| Hospedagem | **Vercel** ou **Netlify** | Deploy automático via GitHub, subdomínio grátis |

**Doações:** o sistema tratará apenas doações de itens.

**Controle de versão e documentação:** Git e GitHub, com o site do projeto publicado via GitHub Pages,
conforme exigido pela disciplina.

### 2.5 Pesquisa de Mercado e Análise Competitiva

#### Ferramentas utilizadas atualmente pela associação

A associação não utiliza hoje nenhum sistema de gestão.

| Alternativa | O que resolve hoje | Limitações para a associação |
| :--- | :--- | :--- |
| Instagram e Facebook | Divulgação das ações, alcance da comunidade e captação de novos apoiadores. | Não centralizam os registros de doações, inscrições e frequência; informações sobre atividades ficam dispersas entre publicações. |
| Cadernos, papel e cadastro isolado no computador | Registro das doações, do cadastro das famílias e da chamada das crianças. | Parte das doações não é registrada; os dados não se conectam; a consulta depende da disponibilidade dos registros e a elaboração de relatórios exige consolidação manual. |
| Grupos de WhatsApp | Comunicação interna entre voluntárias e aviso rápido de distribuições e novas turmas. | Informações se dispersam no histórico; não há registro estruturado e integrado de inscrições, presença e doações. |
| Ferramentas genéricas gratuitas (formulários e planilhas online) | Alternativa para coleta de dados e controles simples. | Exigem configuração dos campos, vínculos e permissões de acesso pela equipe; não oferecem prontas as regras específicas da associação. |

Formulários e planilhas são apresentados como alternativa genérica de comparação, sem pressupor sua
adoção atual pela associação.

#### Soluções similares disponíveis no mercado

Foram pesquisadas soluções disponíveis no mercado destinadas à gestão de organizações sociais,
beneficiários e indicadores de impacto, bem como ao controle de doações de itens e ao registro de
frequência em projetos sociais. A comparação utiliza informações públicas dos fornecedores, consultadas
em 18/09/2026; recursos não confirmados nessas fontes não são considerados inexistentes.

| Solução similar | Recursos relacionados à proposta | Limitações em relação ao contexto da associação |
| :--- | :--- | :--- |
| [Bússola Social](https://www.bussolasocial.com.br/) | Gestão de organizações sociais por meio de projetos, beneficiários, indicadores, evidências, inscrições e relatórios de impacto. | O atendimento ao fluxo de doações de itens e às regras específicas de frequência da associação não foi confirmado nas fontes consultadas. |
| [Ongsys](https://site.ongsys.com.br/) | Gestão financeira por projeto, doadores, voluntários, documentos, relatórios e prestação de contas. | Possui maior foco financeiro, contábil e administrativo do que no acompanhamento cotidiano das famílias e atividades oferecidas. |
| [Trackmob](https://trackmob.com.br/) | Gestão de doadores, doações financeiras, relacionamento e captação de recursos. | É orientada principalmente à captação e ao processamento de doações financeiras, enquanto a proposta trata doações de itens. |
| [PantrySoft](https://www.pantrysoft.com/feature/donations-and-inventory/) | Controle de doações de itens, recebimentos e estoque; acompanhamento da distribuição por beneficiário, conforme a [documentação de relatórios](https://support.pantrysoft.com/inventory-reports). | Voltado a bancos de alimentos e atendimento de necessidades básicas. O suporte à chamada e à regra de 3 faltas das atividades da associação não foi confirmado nas fontes consultadas. |
| [TraxSolutions / TraxAttendance — nFocus](https://www.nfocus.com/) | Gestão de participantes e frequência em programas sociais. O [TRAX Attendance Manager](https://play.google.com/store/apps/details?id=com.nfocus.tam) registra presença nas instalações e atividades, inclusive offline, com sincronização posterior. | O suporte integrado a doações de itens e à regra de 3 faltas sem justificativa não foi confirmado nas fontes consultadas. |

A pesquisa contempla as cinco frentes solicitadas: gestão de organizações sociais (Bússola Social e
Ongsys), doações de itens (PantrySoft), beneficiários (Bússola Social e PantrySoft), frequência
(TraxSolutions/TraxAttendance) e indicadores e relatórios de impacto (Bússola Social). Trackmob
complementa a comparação com soluções de captação financeira.

Existem soluções para essas frentes. Entretanto, a consulta às fontes públicas não demonstrou o
atendimento conjunto a todas as necessidades e regras específicas das Mães Guerreiras. A proposta
busca integrar esses processos à rotina da associação; essa adequação deverá ser validada com a
coordenação. Não se conclui, apenas com esta pesquisa, que os produtos analisados sejam incapazes
de atender ao contexto mediante configuração ou adaptação.

### 2.6 Viabilidade da Proposta

A proposta é viável no contexto da disciplina, considerando o prazo disponível, a equipe de 6 integrantes
e o acesso real ao cliente, que mantém contato frequente por WhatsApp. Ainda que parte da equipe
esteja em processo de aprendizado das tecnologias escolhidas, a proposta foi estruturada de forma
compatível com essa realidade: entregas incrementais em sprints de 2 semanas
([4](#4-estrategias-de-engenharia-de-software) e [6](#6-cronograma-e-entregas)), priorização das
funcionalidades essenciais e validações frequentes com a coordenação ([7.3](#73-processo-de-validacao)).

A primeira priorização (28/09/2026) avaliou o valor por característica de produto; a atual foi
feita pela cliente requisito a requisito e define um MVP de 19 RFs. O objetivo, os limites, o critério e a matriz do recorte
estão na seção [10](../10-mvp/index.md); os requisitos selecionados estão marcados no
[catálogo](../08-requisitos/index.md#mvp-sim).

#### Riscos e mitigação

| Risco | Mitigação |
| :--- | :--- |
| **Não adoção:** se o registro digital não for mais rápido do que anotar no caderno, a coordenação volta ao papel ([1.5](#15-desafios-do-projeto)). | Protótipos validados antes de programar e teste das funcionalidades na associação, conduzido por Makio, sem ajuda da equipe, a cada sprint ([7.3](#73-processo-de-validacao)). O efeito de abandono é acompanhado em [3.2](#32-efeitos-emergentes-e-respostas). |
| **Escopo ambicioso frente ao prazo:** a associação tem muitas frentes. | MVP restrito ([10](../10-mvp/index.md)); demais requisitos priorizados ciclo a ciclo ([9](../09-priorizacao/index.md)). |
| **Dados pessoais de famílias em vulnerabilidade, inclusive durante os testes.** | Autenticação, perfis de acesso e consentimento entram antes do cadastro de famílias (Sprint 6, [6.2](#62-sprints-previsto-realizado)). Só dados sintéticos até o [portão de uso real](#64-portao-de-liberacao-para-uso-real). Fotos e depoimentos só com autorização de uso de imagem registrada. |
| **Disponibilidade da coordenação:** todas atuam voluntariamente e têm agenda cheia. | Validações curtas, na revisão de cada sprint ([7.2](#72-comunicacao)). |
| **Manutenção após o semestre:** a associação não tem equipe técnica. | Entrega do código-fonte, da documentação e de orientações básicas; plano de transição (T02) ([6.5](#65-fechamento-minimo-e-adicional)). |
| **Contas e hospedagem vinculadas a um integrante.** | Transferência das contas (Supabase, deploy, domínio) para um endereço institucional antes da entrega (T04, [6.5](#65-fechamento-minimo-e-adicional)). |
| **Perda de dados por falha ou exclusão.** | Cópia de segurança diária ([RNF05](../08-requisitos/rnf.md#rnf05)) e restauração testada antes de dados reais ([6.4](#64-portao-de-liberacao-para-uso-real)). |
| **Pouca familiaridade das coordenadoras com ferramentas digitais.** | Treinamento e guia de uso em linguagem simples (T03, [RNF02](../08-requisitos/rnf.md#rnf02)). |
| **Limites dos serviços gratuitos:** o crescimento do uso pode gerar custos. | Acompanhamento dos limites e aviso à associação antes de adotar plano pago ([RNF12](../08-requisitos/rnf.md#rnf12)). |

Assim, a proposta é considerada viável, desde que o escopo do MVP permaneça controlado, as
prioridades sejam mantidas ao longo das sprints e a equipe mantenha o tempo de aprendizado das
tecnologias previsto nas primeiras sprints.

### 2.7 Benefícios Esperados

Os benefícios para a associação, as famílias, as voluntárias e os doadores estão descritos como
impactos pretendidos na seção [3.1](#31-impactos-pretendidos).

Metas verificáveis:

| Meta | Como é medida | Quando | Situação |
| :--- | :--- | :--- | :--- |
| Registrar uma doação em **até 2 minutos** | Na associação, Makio pede a uma coordenadora que registre uma doação fictícia em homologação, sem ajuda, do Início até a confirmação. Ele cronometra e repassa o tempo, que é anotado na ata, junto com a contagem de passos do [RNF01](../08-requisitos/rnf.md#rnf01) (CA-RF09-03). | Revisão da Sprint 7 (até 16/11/2026) | Proposta da equipe; confirmada pelo Makio na revisão |
| Reduzir em **pelo menos 80%** as doações sem registro | Comparação com uma linha de base: quantas doações chegam e quantas ficam anotadas no caderno, antes da implantação | Antes do uso real ([6.4](#64-portao-de-liberacao-para-uso-real)) | Preliminar; a linha de base ainda precisa ser levantada com a coordenação, por meio de Makio |

## 3. Intervenção Social

A solução proposta para a Associação Mães Guerreiras tende a produzir uma intervenção social voltada
ao fortalecimento institucional de uma organização comunitária que já atende mais de mil famílias,
transformando um trabalho hoje invisível nos registros em informação capaz de sustentar parcerias,
organizar o atendimento e ampliar o alcance das atividades.

### 3.1 Impactos pretendidos

- preservar o registro do que a associação recebe e distribui, hoje perdido por falta de tempo das
  voluntárias;
- dar à associação argumentos concretos (número de famílias atendidas, doações recebidas,
  frequência nas atividades) para prestar contas a parceiros como CEASA-DF, ASFA e UDF e conquistar
  novos apoiadores;
- reduzir o trabalho manual da coordenação, liberando tempo de voluntárias para o atendimento
  direto à comunidade, com acesso organizado por perfil entre as coordenadoras;
- tornar visível para a comunidade o que está ativo, em que dias e horários e como participar,
  incluindo atividades hoje pouco divulgadas, como o futebol de domingo;
- dar às voluntárias um canal claro para saber onde ajudar, e aos doadores informação objetiva sobre
  o que a associação precisa e como entregar;
- organizar o atendimento das distribuições, tornando mais justo e transparente o critério de quem é
  atendido;
- apoiar a aplicação consistente da regra de frequência, permitindo que vagas ociosas sejam ocupadas
  por outras crianças da comunidade;
- preservar a identidade e a narrativa da associação em um canal próprio e permanente.

### 3.2 Efeitos emergentes e respostas

A solução pode gerar efeitos não totalmente previstos. Cada efeito identificado tem uma resposta
concreta no projeto, para que não fique só como preocupação registrada:

| Efeito emergente a observar | Resposta no projeto |
| :--- | :--- |
| Dependência de uma plataforma que exige manutenção, em uma organização sem equipe técnica própria | Plano de transição, documentação operacional e responsável institucional pela manutenção (risco *Manutenção*, [2.6](#26-viabilidade-da-proposta)) |
| Abandono do registro digital, que passa a conviver com o caderno e gera informação duplicada e menos confiável | Testes de adoção a cada sprint ([7.3](#73-processo-de-validacao)), migração gradual e definição de qual registro passa a ser o oficial a partir de cada entrega |
| Exclusão de famílias, doadores e voluntárias com menor acesso ou familiaridade com tecnologia | WhatsApp, redes sociais e panfletos mantidos como canais complementares; acessibilidade da interface ([RNF09](../08-requisitos/rnf.md#rnf09), [RNF18](../08-requisitos/rnf.md#rnf18)) |
| Maior exposição de dados pessoais de famílias em situação de vulnerabilidade | Perfis de acesso por responsabilidade (CP7), coleta mínima e RNFs de segurança e LGPD ([RNF07](../08-requisitos/rnf.md#rnf07), [RNF13](../08-requisitos/rnf.md#rnf13), [RNF19](../08-requisitos/rnf.md#rnf19)) |
| Publicação de fotos e depoimentos de crianças e famílias | Publicação só com autorização de uso de imagem registrada ([RF42](../08-requisitos/index.md#rf42), [RNF14](../08-requisitos/rnf.md#rnf14)) |
| Formalização do atendimento (senhas, cadastro, registro de faltas) percebida como controle ou burocracia | Teste das telas e fluxos com voluntárias nas revisões de sprint e retorno das famílias, levado pela coordenação, antes de tornar o registro obrigatório |

Assim, a intervenção social da solução não é apenas "digitalizar os cadernos" da associação. Ela consiste
em alterar a forma como a comunidade acessa informações sobre as atividades, como o atendimento é
organizado, como o trabalho voluntário é registrado e como a associação se relaciona com seus parceiros
institucionais, exigindo que os requisitos considerem tanto os benefícios esperados quanto os efeitos
não previstos do uso real do sistema, especialmente os riscos de exclusão digital e de exposição de
dados em uma comunidade marcada por vulnerabilidade social.

## 4. Estratégias de Engenharia de Software

### 4.1 Estratégia Priorizada

**Abordagem de Desenvolvimento de Software:** Ágil.

**Ciclo de vida:** Incremental e Iterativo.

**Processo de Engenharia de Software:** ScrumXP.

### 4.2 Quadro Comparativo

O quadro a seguir compara características do OpenUP e do ScrumXP, os dois processos considerados
para o desenvolvimento da solução da Associação Mães Guerreiras. O OpenUP é, ele próprio, uma versão
leve, iterativa e incremental do Processo Unificado, com documentação enxuta e colaboração contínua
com as partes interessadas; a comparação abaixo busca diferenças reais entre os dois processos, e não
tratar o OpenUP como uma variante pesada do RUP tradicional.

| Característica | OpenUP | ScrumXP |
| :--- | :--- | :--- |
| Abordagem geral | Iterativa e incremental, organizada em quatro fases (Iniciação, Elaboração, Construção, Transição), cada uma com uma ou mais iterações curtas que entregam incrementos testados e integrados. | Iterativa e incremental, organizada em ciclos curtos (sprints) de duração fixa, sem fases formais predefinidas, com entregas funcionais a cada sprint. |
| Estrutura do processo | Papéis, artefatos e marcos definidos, mas propositalmente enxutos e escaláveis para equipes pequenas. | Papéis, eventos e artefatos do Scrum somados às práticas técnicas do XP (programação em pares, integração contínua, testes automatizados, refatoração), com poucos artefatos obrigatórios. |
| Documentação | Documentação mínima e focada no essencial, adaptável ao tamanho do projeto. | Documentação mínima, com foco em comunicação direta e no funcionamento do produto. |
| Colaboração com o cliente | Colaboração contínua com stakeholders ao longo de cada iteração, com validação recorrente, não apenas no início e no fim das fases. | Feedback do cliente a cada sprint, favorecendo ajustes rápidos de prioridade. |
| Práticas técnicas | Recomenda boas práticas de engenharia, mas não prescreve um conjunto fixo de práticas técnicas. | Incorpora explicitamente práticas do XP (pares, testes automatizados, integração contínua, design simples, propriedade coletiva do código) como parte do processo. A equipe não adota TDD: o compromisso é ter testes automatizados das regras críticas, escritos junto com a funcionalidade ([RNF17](../08-requisitos/rnf.md#rnf17)). |
| Indicado para | Equipes pequenas a médias que querem uma estrutura mínima de fases e marcos para orientar o planejamento, mantendo a agilidade. | Equipes pequenas, prazos curtos e cenários em que o aprendizado técnico e o feedback do cliente acontecem durante o próprio desenvolvimento. |

### 4.3 Justificativa

Com base nas características do projeto e nos desafios enfrentados pela Associação Mães Guerreiras, o
ScrumXP é o processo mais adequado pelos seguintes motivos:

1. **Validação frequente com usuárias reais:** o principal risco do projeto é o de adoção
   ([1.5](#15-desafios-do-projeto)). O ScrumXP coloca o cliente ao final de cada sprint, permitindo
   que Makio teste cada funcionalidade e a mostre à coordenação, e que a equipe corrija o rumo em poucas semanas.
   Os demais riscos estão em [2.6](#26-viabilidade-da-proposta).
2. **Flexibilidade e entregas rápidas:** com uma equipe de 6 integrantes, o ScrumXP permite entregas
   incrementais a cada sprint de 2 semanas, com ajustes rápidos de prioridade.
3. **Adaptação ao nível de conhecimento da equipe:** como parte da equipe ainda está aprendendo
   Nuxt.js e Supabase (seção [2.4](#24-tecnologias-a-serem-utilizadas)), as
   práticas técnicas do XP favorecem um aprendizado mais seguro: integração contínua e testes
   automatizados reduzem o risco de regressões enquanto a equipe ainda está se familiarizando com a
   stack, e a programação em pares permite que quem já tem mais domínio de uma tecnologia apoie
   diretamente quem está aprendendo.
4. **Simplicidade de documentação:** como o projeto é conduzido em regime pro bono e sem
   orçamento (seção [1.5](#15-desafios-do-projeto)), o ScrumXP minimiza a
   documentação formal exigida, mantendo o foco da equipe na comunicação e nas entregas
   funcionais, mais compatível com o tempo disponível de uma equipe estudantil e de uma
   coordenação voluntária.

### 4.4 Práticas de XP Adotadas

Para que o processo seja de fato ScrumXP, e não apenas Scrum, a equipe adota as práticas técnicas do
eXtreme Programming abaixo. A terceira coluna mostra como cada uma se liga aos requisitos, e a última
mostra se a prática já é feita, com a evidência.

| Prática | Como a equipe aplica | Ligação com os requisitos | Aplicação e resultado registrados até 27/11/2026 |
| :--- | :--- | :--- | :--- |
| **Integração contínua** | Toda alteração enviada ao repositório passa por build e checagens automatizadas antes de ser integrada à branch principal. | O pipeline fornece evidência de execução para os testes incluídos naquela versão; não substitui a conferência individual dos critérios e RNFs de cada RF. | Em uso. O workflow `sistema` executou com sucesso no commit `a2fcea6` (merge do PR #82, 16/11; [execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/43969005599)) e no commit `7b6b1f9` (merge do PR #90, 24/11; [execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/45305751683)). O workflow `ci` verifica o catálogo antes da publicação do site. |
| **Testes automatizados** | Funcionalidades críticas (registro de doações, chamada, controle de acesso) recebem testes, priorizados pela Analista de QA. | Os critérios de aceitação da ficha de cada RF alimentam a escrita dos testes; a evidência é registrada por regra e por versão, sem presumir que a suíte cobre todos os critérios. | Em uso, com cobertura parcial. Para o RF09, `doacoes.test.ts` e `doacoes_rls.test.sql` passaram no CI do commit `a2fcea6` (16/11; [execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/43969005599)). Para controle de acesso, 42/42 testes pgTAP passaram no CI do commit `7b6b1f9` (24/11; [execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/45305751683)). A cobertura continua parcial: os testes não comprovam RNF03 nas consultas RF19/RF31 nem RNF16 (seção [13.8](../13-dor-dod/index.md#138-reconciliacao-da-dod-27112026)). |
| **Design simples** | Cada requisito é implementado da forma mais simples que atenda ao critério de aceitação. | Nada é construído para requisitos especulativos, que não estão no catálogo. | Em uso: as telas da Sprint 6 trazem só o que os critérios pedem; o que o back-end ainda não oferece ficou fora e está listado no PR #51. |
| **Refatoração contínua** | O código é reorganizado sem alterar o comportamento observável, com apoio dos testes. | Mudanças de requisito vindas da revisão ou da retrospectiva podem disparar refatorações. | Aplicada: no PR #51 (merge `6593ccb`), a interface foi reorganizada em componentes (cabeçalho e menu) e utilitários de formatação e de erro, mantendo os serviços do PR #43; no PR #67 (merge `c72ad32`), a comparação de telefone, e-mail e nome virou funções reaproveitadas no cadastro e na correção de doador, com testes. |
| **Programação em pares, quando possível** | Priorizada nas tarefas de maior risco técnico ou de quem ainda aprende a tecnologia. | A declaração e os critérios da ficha orientam a dupla durante a implementação. | Aplicada: Isabella e Pedro implementaram em par, de forma remota, as telas da Sprint 6 no PR #51 (merge `6593ccb`, 04/11/2026); o PR registra teste local com Supabase e contas de teste. |
| **Propriedade coletiva do código** | Qualquer integrante pode alterar qualquer parte do sistema. | A [rastreabilidade](../11-rastreabilidade/index.md) permite entender o requisito por trás de um trecho de código que a pessoa não escreveu. | Em uso: o aviso de doador duplicado, escrito no back-end da Sprint 6, foi corrigido por outro integrante no PR #67. |

**Relação entre prática, incremento e resultado.** Na Sprint 6, a programação em pares de Isabella e
Pedro resultou nas telas implementadas no PR #51; a refatoração desse PR separou cabeçalho, menu e
utilitários de formatação/erro, preservando os serviços introduzidos no PR #43. Na Sprint 7, o PR #67
reutilizou funções de comparação de telefone, e-mail e nome no cadastro e na correção de doador, com
testes. A integração contínua confirma que os testes incluídos em cada commit executaram; a conclusão
de um RF continua dependendo da verificação dos critérios e RNFs específicos, conforme a DoD
([seção 13.8](../13-dor-dod/index.md#138-reconciliacao-da-dod-27112026)).

## 5. Engenharia de Requisitos

A partir das informações apresentadas nas seções anteriores, foram estabelecidas as atividades da
Engenharia de Requisitos (ER), suas práticas e técnicas, em alinhamento ao processo ScrumXP definido
na seção [4](#4-estrategias-de-engenharia-de-software). Como a operação da associação é predominantemente
manual e conduzida por voluntárias com pouco tempo disponível, o levantamento e o refinamento dos
requisitos são realizados principalmente nas reuniões com Makio. Ele apresenta as rotinas e as
necessidades da associação, esclarece dúvidas e consulta a coordenação quando necessário.
As informações sobre os cadernos de doações, o cadastro de famílias e as listas de chamada foram
obtidas pelo relato dele.

Ao longo desta seção, distingue-se **prática** (o objetivo exercido, ex.: priorizar requisitos), **técnica**
(o método concreto usado para isso, ex.: MoSCoW) e **artefato/resultado** (o produto gerado pela
técnica, ex.: backlog priorizado). O catálogo de requisitos, os critérios de aceitação e o protótipo de telas citados abaixo são tratados
como artefatos (resultado de uma técnica), e não como técnicas em si.

### 5.1 Atividades e Técnicas da ER e ScrumXP

O quadro mapeia as atividades, práticas e técnicas da ER aos momentos do processo ScrumXP.

| Momentos do ScrumXP | Atividades da ER | Prática | Técnica | Resultados Esperados |
| :--- | :--- | :--- | :--- | :--- |
| Planejamento da Release | Elicitação e Descoberta | Levantamento de Requisitos | Entrevistas, Questionário, Brainstorming | Rotinas manuais da associação compreendidas e requisitos de alto nível identificados. |
| Planejamento da Release | Análise e Consenso | Priorização de Requisitos | Priorização MoSCoW, Matriz de Valor de Negócio × Esforço Técnico (4 × 4) | MVP validado com Makio em 28/09/2026 (seção [10](../10-mvp/index.md)). |
| Planejamento da Release | Declaração | Especificação dos Requisitos | Catálogo de RFs (com a história de usuário de cada um) e de RNFs | 45 RFs declarados no [catálogo integrado](../08-requisitos/index.md), cada um com sua história de usuário, e 19 RNFs com critério verificável ([8.1](../08-requisitos/rnf.md)), com o vocabulário usado pela associação. |
| Planejamento da Release | Representação | Representação do Contexto | Rich Picture, Diagrama de Contexto | Cenário atual da associação e fronteira do sistema representados ([1.3](#13-rich-picture)). |
| Planejamento da Release | Organização e Atualização | Organização do Backlog | Catálogo integrado, Mapa de Histórias | Requisitos organizados em jornadas e releases ([mapa de histórias](../12-mapa/index.md)) e rastreados do problema à evidência ([11](../11-rastreabilidade/index.md)). |
| Planejamento da Release | Verificação e Validação | Revisão dos Requisitos e Validação do Escopo | Walkthrough (professor e monitor), Revisão por pares entre equipes, Feedback do cliente | Apontamentos tratados um a um ([registro da revisão por pares](../00-evidencias/index.md#registro-da-revisao-por-pares)) e MVP validado com Makio ([5.4](#54-verificacao-e-validacao-dos-requisitos)). |
| Planejamento da Sprint | Elicitação e Descoberta | Refinamento de Requisitos | Entrevistas, Análise de Tarefas | Requisitos refinados a partir das rotinas reais das coordenadoras, relatadas por Makio, e preparados para a sprint. |
| Planejamento da Sprint | Análise e Consenso | Análise de Dependências e Viabilidade | Spike Técnico | Consenso sobre dependências, viabilidade técnica e prioridades da sprint. |
| Planejamento da Sprint | Declaração | Definição de Critérios de Aceitação e Regras de Negócio | Lista de Condições de Satisfação, Lista de Regras de Negócio | Critérios de aceitação escritos na ficha de cada RF e regras de negócio registradas em [8.2](../08-requisitos/regras.md). |
| Planejamento da Sprint | Representação | Criação de Diagramas | Diagrama de Estados | Regras com estados desenhadas e ligadas às fichas ([5.5](#55-representacao-dos-requisitos)). |
| Planejamento da Sprint | Verificação e Validação | Validação por Protótipo | Teste de usabilidade com tarefas sobre o protótipo de alta fidelidade | Telas do protótipo validadas com Makio, que os mostra à coordenação, antes de o requisito entrar na sprint (item D4 da DoR; [ata de 26/10](../00-atas/index.md#ata-de-26102026)). |
| Planejamento da Sprint | Verificação e Validação | Verificação da Prontidão | Checklist da Definição de Preparado (DoR), DEEP e INVEST como checklists | Apenas requisitos que passam em todos os itens da DoR (seção [13](../13-dor-dod/index.md)) entram na sprint; resultado do [DEEP](../08-requisitos/index.md#deep) e do [INVEST](../08-requisitos/index.md#invest) registrado no catálogo. |
| Planejamento da Sprint | Organização e Atualização | Refinamento dos Requisitos | Refinamento do catálogo (backlog grooming) | Fichas refinadas com Makio antes do início da sprint; o que depende da coordenação vai por ele. |
| Execução da Sprint | Verificação e Validação | Verificação dos Requisitos | Revisão dos Critérios de Aceitação, Análise de Consistência (`scripts/catalogo.py verificar`) | Fichas consistentes com o histórico e com as dependências antes de cada publicação do site. |
| Execução da Sprint | Organização e Atualização | Acompanhamento do Backlog | Reunião de acompanhamento da equipe ([7.2](#72-comunicacao)) | Situação das fichas atualizada e alinhada com os objetivos da sprint em andamento. |
| Revisão da Sprint | Verificação e Validação | Verificação da Conclusão | Checklist da Definição de Pronto (DoD) | Só são apresentados na revisão os requisitos que passam em todos os itens da DoD (seção [13](../13-dor-dod/index.md)); as demais voltam ao backlog. |
| Revisão da Sprint | Verificação e Validação | Validação com a Coordenação | Coleta de Feedback, Teste com Usuárias Reais | Requisitos e funcionalidades validados por Makio, que os mostra à coordenação e traz o retorno dela. |
| Revisão da Sprint | Análise e Consenso | Negociação das Alterações | Análise do Feedback, Negociação | Alterações analisadas e classificadas como incorporadas, adiadas ou retiradas do escopo. |
| Revisão da Sprint | Organização e Atualização | Atualização dos Requisitos | Revisão das fichas: declaração, critérios e prioridade | Fichas atualizadas conforme o feedback e mudanças registradas no [histórico](../14-historico/index.md). |
| Retrospectiva da Sprint | Análise e Consenso | Análise de Problemas da ER | Retrospectiva Start/Stop/Continue | Problemas relacionados aos requisitos e à comunicação identificados e analisados. |
| Retrospectiva da Sprint | Organização e Atualização | Atualização da Organização dos Requisitos | Ações de Melhoria Contínua | Melhorias incorporadas à organização dos requisitos e registradas nas Lições Aprendidas (seção [15](../15-licoes/index.md)). |
| Planejamento da Próxima Release | Elicitação e Descoberta | Identificação de Novos Requisitos | Entrevistas de Acompanhamento, Análise de Domínio de Negócio | Novos requisitos identificados e requisitos existentes revisados a partir do uso real da plataforma. |
| Planejamento da Próxima Release | Análise e Consenso | Priorização Estratégica | Priorização MoSCoW, Matriz de Valor de Negócio × Esforço Técnico | Requisitos das releases seguintes repriorizados para a próxima release. |
| Planejamento da Próxima Release | Declaração | Declaração de Novos Requisitos | Nova ficha no catálogo (declaração e história de usuário) | Novos RFs declarados no catálogo e ligados aos objetivos da próxima release. |
| Planejamento da Próxima Release | Organização e Atualização | Revisão do Backlog | Reordenação do catálogo, Mapa de Histórias | Ordem do catálogo e mapa de histórias atualizados para o próximo ciclo. |

**Como as técnicas são aplicadas**

- **Entrevistas:** com Makio, nas reuniões gravadas (ver [Evidências](../00-evidencias/index.md)). As
  perguntas para a Daiane e as demais coordenadoras (Maria Guerra, Luzia, Liz e Cleide) sobre o caderno de
  doações, o cadastro das famílias e a chamada em papel vão por ele, que traz as respostas. Na Unidade 1, a
  coordenação respondeu também um questionário (Sprint 2). No planejamento da sprint, regras como as 3
  faltas seguidas sem justificativa e o rodízio mensal do Domingo Recreativo são confirmadas da mesma forma.
- **Brainstorming:** com a equipe e a coordenação, sobre o portal institucional, o registro de
  doações e os relatórios desejados pelos parceiros, usando os termos da associação (Sacola Verde,
  senha, rodízio, Domingo Recreativo).
- **Análise de tarefas:** etapas que as coordenadoras seguem para registrar uma doação, fazer a
  chamada ou organizar o atendimento, procurando dificuldades e oportunidades de simplificação.
- **Spike técnico:** investigação curta, feita pela dupla responsável, antes da sprint, por exemplo
  sobre o controle de perfis de acesso e o armazenamento seguro dos dados das famílias.
- **Critérios de aceitação:** escritos como lista de condições de satisfação numeradas, sem notação
  Given-When-Then (ver [5.3](#53-declaracao-dos-requisitos)).
- **Prototipação de alta fidelidade:** telas do painel e do portal validadas com Makio antes de
  programar, porque a simplicidade é condição para a ferramenta substituir o caderno. Ele também as
  mostra à coordenação e repassa o retorno.
- **Teste com usuárias reais:** Makio executa a tarefa em homologação na revisão (registrar uma doação,
  fazer uma chamada) e, na associação, pede a uma coordenadora ou voluntária que a repita sem ajuda. O
  resultado chega à equipe pelo relato dele ou por gravação. Esta é a alternativa quando a equipe não
  tem acesso presencial às usuárias.
- **Retrospectiva:** formato Start/Stop/Continue, simples de aplicar em um grupo pequeno.

### 5.2 Rastreabilidade dos Requisitos

A cadeia de rastreabilidade e o lugar onde cada vínculo é mantido estão na seção
[11 · Rastreabilidade](../11-rastreabilidade/index.md). Os vínculos de cada requisito ficam na ficha
dele, no [catálogo integrado](../08-requisitos/index.md).

### 5.3 Declaração dos Requisitos

Esta seção reúne, em um só lugar, como a equipe declara os requisitos: quais tipos de declaração
são usados, em que nível de abstração (negócio, usuário ou produto) e em que momento do ScrumXP
cada um aparece. O quadro abaixo mostra cada tipo de declaração como um post-it, colorido pela
família a que pertence (narrativa, estruturada, orientada a valor, catálogo ou multimodal).
Post-its com borda tracejada são declarações previstas no processo que ainda não foram
produzidas.

![Quadro de declarações dos requisitos do projeto Mães Guerreiras](../assets/quadro-de-declaracoes.png)

#### Tipos de declaração por nível

| Nível | O que responde | Tipos de declaração usados | Onde está no site |
| :--- | :--- | :--- | :--- |
| Negócio | Por que o produto existe? | Narrativa em texto livre (contexto, problema, objetivo geral), declarações curtas (OE1 a OE6), narrativas de impacto (VN1 a VN7) | Seções 1, 2.1, 2.2 e 3 |
| Usuário | O que o produto precisa oferecer? | Tabela de características de produto (CP1 a CP7), personas e jornadas | Seções 2.3 e 12 |
| Produto | Como cada requisito se comporta? | **Uma declaração por RF** (verbo + objeto, com agente), com a história de usuário no formato "Como…, quero…, para…" **na mesma ficha**; catálogo de RNFs com critério verificável; regras de negócio (RN01 a RN21); critérios de aceitação; glossário; agente de cada RF no campo *Agentes* da ficha | Seção 8 (catálogo, 8.1, 8.2 e 8.3) |

**Uma técnica por nível, sem nível extra.** Até 27/10/2026, cada RF tinha também uma user story com
ID próprio (RF09 → US09), o que criava um segundo registro do mesmo requisito e mais um nível de
rastreabilidade. A partir de 29/10/2026, a história deixa de ter ID: ela é a parte *História de
usuário* da ficha do RF. Quando o comportamento muda por ator, a ficha traz uma história por ator
(a, b). Casos de uso e cenários não são usados; se forem adotados, cada um precisa ter função
explícita (detalhar fluxos alternativos e de exceção) e ficar ligado à ficha do RF.

#### Fatores que influenciaram as escolhas

| Fator de influência | Escolha feita pela equipe |
| :--- | :--- |
| Cliente próximo e sem formação técnica | História de usuário de cada RF em frases curtas, no formato "Como..., quero..., para...", fáceis de discutir com Makio e a coordenação nas reuniões de validação. |
| Abordagem ágil (ScrumXP) | Fichas que amadurecem a cada sprint, em vez de uma especificação completa no início do projeto. Os critérios de aceitação são escritos para os requisitos da próxima sprint, e não para o catálogo inteiro de uma vez. |
| Equipe em formação | Critérios de aceitação escritos como condições de satisfação simples e numeradas (por exemplo, CA-RF09-01), sem notação BDD, que podem virar testes automatizados diretamente (seção [4.4](#44-praticas-de-xp-adotadas)). |
| Dados pessoais de famílias e crianças (LGPD) | RNFs declarados em catálogo, cada um com critério verificável, e regras de negócio separadas do texto dos RFs, para que possam ser verificadas e alteradas sem reescrever os requisitos. |

#### O que não é declaração

Alguns artefatos do site apoiam a Engenharia de Requisitos, mas não declaram requisitos: o mapa
de stakeholders (apoio à identificação), a matriz de valor × esforço e o MVP (análise e consenso,
seções 9 e 10), o mapa de histórias (organização, seção 12) e a DoR e a DoD
(verificação, seção 13; ver [5.4](#54-verificacao-e-validacao-dos-requisitos)).

### 5.4 Verificação e Validação dos Requisitos

Esta seção reúne, em um só lugar, como a equipe avalia a qualidade dos requisitos e a adequação
deles ao que a associação precisa. **Verificação** é o que a equipe faz sobre o que foi declarado
e representado (o requisito foi feito da maneira correta?). **Validação** é o confronto desse
entendimento com Makio e, por meio dele, com a coordenação (o requisito feito é o requisito
certo?). As duas não acontecem em sequência: a [DoR](../13-dor-dod/index.md) é uma verificação da
equipe, mas dois dos seus itens (protótipo validado e comportamento confirmado pelo cliente) só
passam depois de uma validação.

#### Estratégia

| Pergunta | Resposta da equipe |
| :--- | :--- |
| Quando aplicar? | No planejamento da release (revisões do professor, do monitor e de outra equipe; validação do MVP), no planejamento da sprint (DoR), na execução (revisão dos critérios e verificação automática do catálogo) e na revisão da sprint (DoD e validação com Makio). Fora desses momentos, uma mudança registrada no [histórico](../14-historico/index.md) dispara a conferência das fichas afetadas ([11.5](../11-rastreabilidade/index.md#115-quando-revisar-os-vinculos)). |
| O que verificar? | As fichas do [catálogo](../08-requisitos/index.md) (declaração, história, critérios, condições e vínculos), o backlog como conjunto e a consistência entre fichas, histórico, DoR e atas. |
| O que validar? | O escopo do MVP, o valor de cada requisito, o protótipo das telas, os critérios de aceitação e as funcionalidades em homologação. |
| Quanto rigor? | Leve na descoberta (conversas e reuniões gravadas), moderado antes de cada sprint (checklist da DoR) e mais forte no que envolve dados pessoais de famílias e crianças ([RNF07](../08-requisitos/rnf.md#rnf07), [RNF13](../08-requisitos/rnf.md#rnf13) e o [portão de uso real](#64-portao-de-liberacao-para-uso-real)). |
| Quais evidências? | Issues, atas, gravações, tabelas da DoR e da DoD e linhas do histórico, indicadas na tabela abaixo. |

#### Técnicas usadas e onde está o resultado de cada uma

| Técnica | Tipo | Quando | O que examina | Resultado |
| :--- | :--- | :--- | :--- | :--- |
| Walkthrough (leitura do site pelo professor e pelo monitor, com apontamentos) | Verificação | A cada entrega de unidade | Visão do produto, catálogo, backlog e mapa | Issues #20, #26 e #27 e as mudanças [MUD-004](../14-historico/index.md#mud-004) a [MUD-009](../14-historico/index.md#mud-009); [ata de 22/09](../00-atas/index.md#ata-de-22092026) |
| Revisão por pares entre equipes | Verificação | Unidade 2 | RFs e RNFs | [Registro da revisão por pares](../00-evidencias/index.md#registro-da-revisao-por-pares): cada apontamento, a decisão da equipe (aceito, aceito em parte ou recusado) e o ajuste ou a justificativa; [ata de 28/09](../00-atas/index.md#ata-de-28092026); [lição 1 da Unidade 2](../15-licoes/index.md#unidade-2) |
| Checklist da DoR | Verificação | Planejamento da sprint | Cada RF que vai entrar na sprint | [13.6](../13-dor-dod/index.md#136-aplicacao-da-dor-aos-requisitos-da-sprint-6) |
| Checklist da DoD | Verificação | Antes da revisão da sprint | Cada RF implementado | [13.5](../13-dor-dod/index.md#135-exemplo-de-aplicacao-rf09-registrar-doacao-recebida) e a issue de verificação da DoD da sprint |
| DEEP, aplicado como checklist | Verificação | No planejamento da sprint | O backlog como conjunto | [Verificação DEEP do catálogo](../08-requisitos/index.md#deep) |
| INVEST, aplicado como checklist | Verificação | Planejamento da sprint | A história de usuário de cada RF da sprint | [Verificação INVEST](../08-requisitos/index.md#invest) |
| Análise de consistência automática (`scripts/catalogo.py verificar`) | Verificação | Antes de cada publicação do site | Dependências nos dois sentidos, ordem do backlog, agentes e notas de evolução contra o histórico | Publicação só segue sem problemas apontados ([11.2](../11-rastreabilidade/index.md#112-tipos-de-vinculo)) |
| Feedback do cliente | Validação | Contínuo (WhatsApp) e nas reuniões | Escopo, valor e comportamento dos requisitos | [Atas](../00-atas/index.md) e [Evidências](../00-evidencias/index.md) |
| Critérios de aceitação confirmados pelo cliente | Validação | Antes da sprint (item D9 da DoR) | Condições de satisfação de cada RF | Coluna D9 em [13.6](../13-dor-dod/index.md#136-aplicacao-da-dor-aos-requisitos-da-sprint-6) |
| Validação por protótipo (teste de usabilidade com tarefas) | Validação | Antes da sprint (item D4 da DoR) | Telas e fluxo dos RFs com interface | [Ata de 26/10](../00-atas/index.md#ata-de-26102026), [MUD-003](../14-historico/index.md#mud-003) |
| Teste em homologação pelo cliente | Validação | Revisão da sprint | Funcionalidades entregues | [Ata de 02/11](../00-atas/index.md#ata-de-02112026) |
| Uso real na associação | Validação | Depois do portão de liberação | Rotina de doações e de chamada | Previsto ([6.4](#64-portao-de-liberacao-para-uso-real)) |

Cenários, casos de uso e inspeções formais (com papéis definidos) não são usados. O produto não é
crítico, a equipe é pequena e o cliente não tem formação técnica; o rigor fica nos checklists e
na conferência automática do catálogo.

#### O que muda por tipo de requisito

| Tipo | Verificação | Validação |
| :--- | :--- | :--- |
| Requisito funcional | A ficha tem agente, campos obrigatórios, exceções nos critérios e dependências (DoR, itens D1, D3, D6 e D7). | Makio confirma o comportamento (D9), vê o protótipo (D4) e testa em homologação. |
| Requisito não funcional | Cada RNF traz a própria medida, e a DoD exige medir de fato (por exemplo, até 3 segundos em 95% das consultas, [RNF03](../08-requisitos/rnf.md#rnf03)). | Makio confirma se o nível pedido faz sentido para a rotina e para o custo zero ([RNF12](../08-requisitos/rnf.md#rnf12)). |
| Regra de negócio | Cada regra tem origem registrada e fica separada do texto do RF ([8.2](../08-requisitos/regras.md); DoR, item D2). | Makio confirma se a regra ainda vale (por exemplo, as 3 faltas sem justificativa). |

A validação com o cliente não substitui a DoD: um requisito validado em homologação só é concluído
quando passa em todos os itens da DoD.

#### O que acontece com um achado

1. O achado é registrado onde surgiu: issue (revisões e defeitos), ata (reuniões com o cliente) ou
   tabela da DoR e da DoD.
2. A equipe analisa se ele procede e qual atividade precisa ajustar (declaração, critérios, regra,
   protótipo ou prioridade).
3. A ficha é ajustada e a mudança ganha uma linha no [histórico](../14-historico/index.md), com a
   origem e a quem foi comunicada.
4. O que a equipe aprendeu vai para as [lições aprendidas](../15-licoes/index.md) e, quando faz
   sentido, vira item novo da DoR, da DoD ou do script de verificação.

### 5.5 Representação dos Requisitos

Esta seção reúne, em um só lugar, como a equipe representa os requisitos. **Declarar** é dizer em
texto o que o sistema deve fazer ([5.3](#53-declaracao-dos-requisitos)); **representar** é mostrar,
em figura ou modelo, como as partes se ligam. A equipe usa representações informais e semiformais,
escolhidas pelo que cada uma ajuda a enxergar (o foco).

#### Representações usadas

| Representação | Nível | Foco | O que ajuda a responder | Momento | Onde está |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Rich Picture | Informal | Contextual | Como a associação funciona hoje e onde estão os problemas? | Planejamento da Release | [1.3](#13-rich-picture) |
| Diagrama de contexto | Informal | Contextual | O que é o sistema, quem o usa e o que fica de fora? | Planejamento da Release | [1.3](#diagrama-de-contexto) |
| Diagrama de estados da chamada | Semiformal | Comportamental | Quando a chamada abre, quem corrige e até quando, e que falta conta? | Planejamento da Sprint | [Abaixo](#diagrama-de-estados-da-chamada) |

Os níveis seguem a classificação do capítulo 10 da disciplina: o diagrama de contexto está entre as
representações informais sistêmicas, junto com a Rich Picture. O diagrama de estados usa a notação da UML
e por isso é semiformal.

O protótipo do Figma não aparece nesta tabela porque é de alta fidelidade, o que pelo capítulo já é design.
Ele é usado para validar os requisitos com o Makio (ver [5.4](#54-verificacao-e-validacao-dos-requisitos)).

O foco informacional (os dados e os termos) é atendido em texto, pelo
[glossário](../08-requisitos/glossario.md) e pelas [regras de negócio](../08-requisitos/regras.md).

#### Quando a equipe desenha um diagrama

Só quando o texto deixa dúvida: requisitos com regra que muda conforme o estado, o perfil ou a data.
A chamada é o caso do MVP: quatro fichas ([RF27](../08-requisitos/index.md#rf27) a
[RF30](../08-requisitos/index.md#rf30)) e três regras
([RN15](../08-requisitos/regras.md#rn15) a [RN17](../08-requisitos/regras.md#rn17)) descrevem o
mesmo objeto. Cadastros simples, como categoria e doador, ficam só com a declaração e os critérios
de aceitação.

#### Diagrama de estados da chamada {#diagrama-de-estados-da-chamada}

![Diagrama de estados da chamada e do registro de frequência](../assets/representacao/estados-da-chamada.svg)

*Como ler:* cada caixa arredondada é uma situação em que a chamada (em cima) ou o registro de um
participante (embaixo) pode estar. Cada seta é uma ação, e o texto entre colchetes é a condição para
ela acontecer. As regras vêm de [RN15](../08-requisitos/regras.md#rn15) (abertura dentro do prazo do
encontro: até 24 horas após o término da atividade, mais 24 horas em caso de falha de conexão), [RN16](../08-requisitos/regras.md#rn16) (falta justificada) e
[RN17](../08-requisitos/regras.md#rn17) (quem corrige e até quando, no mesmo prazo de 24 horas). A sinalização por faltas
seguidas ([RN18](../08-requisitos/regras.md#rn18)) fica fora do MVP.

*Situação:* proposta da equipe em 15/11/2026, revista em 01/12/2026 para seguir a redação vigente da
RN15 e da RN17 (prazo de 24 horas após o término, em vez de "data do encontro" e "fim do dia").

#### Ligação com as fichas

A ficha de cada requisito representado ganha o campo **Representações**, com o link para o
diagrama. Assim se vai do requisito à figura e, pela lista de regras e fichas acima, da figura ao
requisito. Quando a ficha ou a regra muda, o diagrama é revisto na mesma mudança, e a linha do
[histórico](../14-historico/index.md) cita os dois.

#### Onde os diagramas são mantidos

No FigJam da equipe, o mesmo espaço do quadro de declarações e das retrospectivas. O site recebe a
imagem exportada. Até a conferência na retrospectiva da Sprint 7, as duas figuras desta versão valem
como proposta.

#### O que a equipe não usa

- **Representação formal** (especificação matemática): indicada para sistemas críticos. Aqui, os
  critérios de aceitação e os testes automatizados dão a precisão necessária.
- **Casos de uso e cenários:** as histórias de usuário com critérios de aceitação já cobrem o mesmo
  papel (ver [5.3](#53-declaracao-dos-requisitos)).
- **Modelo de dados na documentação de requisitos:** o esquema do banco é decisão de projeto e fica
  no código.

## 6. Cronograma e Entregas

O cronograma parte do processo ScrumXP definido na seção [4](#4-estrategias-de-engenharia-de-software), das
atividades de Engenharia de Requisitos descritas na seção [5](#5-engenharia-de-requisitos) e da ordem do
[catálogo integrado](../08-requisitos/index.md#ordem). O calendário da disciplina
(Unidades 1 a 4, de 11/08/2026 a 10/12/2026) é tratado como restrição externa (seção [6.6](#66-marcos-da-disciplina-restricao-externa)).

### 6.1 Como ler este cronograma

- **Prazo e escopo:** 43 dos 45 RFs estão planejados até 10/12/2026, na ordem do catálogo, que
  segue a [matriz do MVP](../10-mvp/index.md#104-matriz-que-leva-a-escolha-do-mvp). RF06 e RF07
  (valor 1) não estão planejados. A situação atual (RFs concluídos pela DoD) fica no topo do
  [catálogo](../08-requisitos/index.md).
- **Sprint e dependências de cada requisito** estão na ficha dele. Os complementos da Fatia 2
  estão marcados como [MVP: complemento](../08-requisitos/index.md#mvp-complemento).
- **Só a sprint atual tem compromisso.** As seguintes têm objetivo e previsão, recalculada em cada
  revisão de sprint com a velocidade medida.
- **Previsto × Realizado:** cada sprint registra o que foi planejado, o que de fato aconteceu e a
  evidência que comprova. Item sem evidência não conta como realizado.
- **Nenhum requisito entra em sprint sem passar pela DoR** (seção [13](../13-dor-dod/index.md)), nem
  é dada como concluída sem passar pela DoD.

### 6.2 Sprints: previsto × realizado

**Situação:** Concluída · Em andamento · Não realizada · Prevista.

| Sprint | Período | Objetivo | Previsto | Realizado | Situação | Evidência |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Sprint 1 | 11/08 a 24/08 | Conhecer o cliente e o negócio | Entrevistas com Makio e Daiane; proposta v0.1 | Entrevistas e proposta realizadas *(confirmar)* | Concluída | |
| Sprint 2 | 25/08 a 07/09 | Visão do Produto e Projeto (Entrega Parcial 1) | Questionário com Daiane; documento v0.3; site no GitHub Pages | Documento e site publicados | Concluída | |
| Sprint 3 | 08/09 a 21/09 | Backlog detalhado e planejamento técnico | Backlog detalhado; protótipos de baixa fidelidade validados | Backlog detalhado. Protótipos não realizados | Não realizada (protótipos) | Protótipos feitos depois, na Sprint 6: [avaliação de 26/10](../00-evidencias/index.md#avaliacao-do-prototipo-26102026) |
| Sprint 4 | 22/09 a 05/10 | Priorizar o MVP e preparar o ambiente (Entrega Parcial 2) | Matriz 4x4; validação do MVP; ambiente e autenticação inicial | Matriz 4x4 e valor de negócio com Makio (25/09); MVP validado (28/09). Ambiente não configurado | Não realizada (ambiente) | [Valor de negócio, 25/09](../00-evidencias/index.md#avaliacao-do-valor-de-negocio-25092026) · [Validação do MVP, 28/09](../00-evidencias/index.md#validacao-do-mvp-28092026) |
| Sprint 5 | 06/10 a 19/10 | Doações com acesso seguro (Entrega Parcial 3) | RF39 a RF42, RF08 a RF12 | Critérios de aceitação de RF08 a RF12 e RF39 a RF42; replanejamento em 17/10. Nenhuma história implementada | Não realizada (produto) | |
| Sprint 6 | 20/10 a 02/11 | **Compromisso:** a coordenadora registra doações com acesso seguro | T01 e os [itens da Sprint 6](../08-requisitos/index.md#sprint-6) | T01: esqueleto do sistema (PR #31), Supabase e homologação na Vercel. Back-end de acesso, consentimentos e doações (PR #43) e telas conforme o protótipo (PR #51), em homologação; protótipo validado com o Makio em 26/10 e funcionalidades da Sprint 6 validadas por ele em homologação em 02/11. Verificação da DoD em 02/11: **nenhum dos 8 RFs concluído**. Faltam testes automatizados por regra e CI ligado ao commit, a correção da #47 e o registro de doação pela coordenadora sem ajuda. Os 8 RFs seguiram para a Sprint 7 e passaram na DoD em 16/11 | Não realizada (DoD) | [Back-end](../00-evidencias/index.md#sprint-6-back-end-de-acesso-consentimentos-e-doacoes-issue-33) · [Protótipo, 26/10](../00-evidencias/index.md#avaliacao-do-prototipo-26102026) · [Validação da Sprint 6](../00-evidencias/index.md#validacao-da-sprint-6-com-makio-02112026) · DoD na issue #35 |
| Sprint 7 | 03/11 a 16/11 | **Compromisso:** fechar o MVP (R1, a doação chega à família, e R2, a educadora faz a chamada) | [12 itens da Sprint 7](../08-requisitos/index.md#sprint-7), todos do MVP, e os 8 RFs da Sprint 6 que não passaram na DoD | Back-end (PR #68) e telas (PR #82) de famílias, participantes, turmas, destinação e frequência, em homologação com dados fictícios. Validação com o Makio em 15/11, em teste de usabilidade baseado em tarefas, sem ajustes pedidos; RF29 e RF30 não entraram nas tarefas. Verificação da DoD em 16/11, reconciliada em 27/11 ([13.8](../13-dor-dod/index.md#138-reconciliacao-da-dod-27112026)): **6 dos 12 RFs da Sprint 7 concluídos** (RF10, RF18, RF20, RF23, RF29 e RF30) e os 8 da Sprint 6. RF14, RF16, RF27 e RF28 voltaram para em andamento porque o RNF16 não foi implementado; RF19 e RF31, porque falta a medição do RNF03. O MVP não está completo: R1 depende do RF14, e R2, do RF27 e do RF28 ([10.8](../10-mvp/index.md#108-situacao-do-mvp-27112026)) | Não realizada (MVP incompleto) | [Validação da Sprint 7, 15/11](../00-evidencias/index.md#validacao-da-sprint-7-com-makio-15112026) · DoD nas issues #65 e #35 · [Reconciliação, 27/11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/issues/65#issuecomment-7220914844) |
| Sprint 8 | 17/11 a 30/11 | **Compromisso replanejado em 27/11** ([6.3](#63-velocidade-necessaria)): fechar as pendências do MVP e começar os complementos de R3. Sprint reduzida pelas apresentações (24/11 a 26/11) | Planejado em 17/11: [17 itens da Sprint 8](../08-requisitos/index.md#sprint-8), primeiro os de valor 3, depois os de valor 2; T02. Replanejado em 27/11: RNF16 e RNF03 nos 6 RFs do MVP em andamento; depois RF24, RF25 e RF26 | **O replanejamento de 27/11 foi superado.** Até 27/11: critérios de aceitação da Sprint 8 e do Fechamento (PR #107), uma issue por RF (#108 a #131), correção do saldo zerado (PR #90) e revisão da automação da situação (PR #113); nenhum RF da Sprint 8 implementado. Depois de 27/11: RNF16 implementado nos cadastros e na chamada (28/11), e os 23 RFs que faltavam implementados e publicados em homologação (RF01 a RF05, RF13, RF15, RF17, RF21, RF22, RF24 a RF26, RF32 a RF38 e RF43 a RF45), com decisão provisória no lugar das pendências de definição (MUD-100 a MUD-113). Validação com Makio em 28/11 e 30/11 (RF27, RF29 e RF30) e validação final em 30/11. Em 01/12, a equipe marcou as caixas de DoD nas issues, e o catálogo registra **43 de 43 RFs concluídos** | Concluída | Issues #108 a #131 e #65 · [PR #107](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/pull/107) · [atas de 28/11](../00-atas/index.md#ata-de-28112026) e [30/11](../00-atas/index.md#ata-de-30112026) |
| Fechamento | 01/12 a 10/12 | Homologar e transferir o sistema ([6.5](#65-fechamento-minimo-e-adicional)) | Mínimo: homologação, T03, T04. Adicional: nenhum item pendente, porque os previstos como adicional (RF01 a RF05 e RF44 no plano de 17/11; RF15 e RF17 no replanejamento de 27/11) foram implementados na Sprint 8 | — | Prevista | |

### 6.3 Velocidade necessária

| Período | RFs previstos | Acumulado | Realizado (DoD) |
| :--- | :---: | :---: | :---: |
| Sprint 6 | 8 + T01 | 8 de 43 | T01 e 0 RFs (verificação de 02/11) |
| Sprint 7 | 12 (MVP completo) | 20 de 43 | 14 RFs: 6 da Sprint 7 e 8 da Sprint 6 (verificação de 16/11, reconciliada em 27/11) · **14 de 43** |
| Sprint 8 (planejado em 17/11) | 17 | 37 de 43 | |
| Sprint 8 (replanejado em 27/11) | 6 do MVP + 3 (RF24 a RF26) | 23 de 43 | |
| Fechamento (adicional) | até 2 (RF15 e RF17) | 25 de 43 | |
| Sprint 8 (realizado até 30/11) | 23 implementados, além dos 20 das Sprints 6 e 7 | 43 de 43 | **43 de 43** (caixas de DoD marcadas em 01/12) |

Dos 45 RFs, 43 estão planejados. RF06 e RF07 receberam valor 1 (*Won't have now*) da cliente e
[não estão planejados](../08-requisitos/index.md#sprint-nao-planejado) neste semestre.

**O que a Sprint 7 mede de capacidade.** Os 20 RFs registrados em 16/11 não eram 20 RFs novos: 8
vinham da Sprint 6, já implementados e validados em 02/11, e só precisaram de correções e da
verificação. O trabalho novo da Sprint 7 foram os 12 RFs dela, implementados em cerca de uma semana
(back-end no PR #68, em 14/11; telas no PR #82, em 16/11), com esforço somado de 19 pontos na escala
da [priorização](../09-priorizacao/index.md#92-escalas-usadas-nas-fichas). Desses, 6 passaram na DoD
(9 pontos). A velocidade medida, portanto, é de **cerca de 19 pontos implementados e 9 concluídos
pela DoD por semana de desenvolvimento**, e não de 20 RFs por sprint.

**Replanejamento da Sprint 8 (proposta da equipe em 27/11/2026).** Os 17 RFs previstos em 17/11 somam
36 pontos, quase o dobro do que a equipe implementou na Sprint 7, e nenhum deles tinha começado até
27/11. Até o corte de código (04/12) resta cerca de uma semana. A proposta é:

1. **Primeiro, fechar o MVP:** implementar e verificar o RNF16 nos cadastros e na chamada (RF14, RF16,
   RF27 e RF28) e medir o RNF03 nas consultas (RF19 e RF31). O RNF16 tem a maior lacuna de capacidade
   da equipe (seção [10.6](../10-mvp/index.md#106-rnfs-no-mvp)).
2. **Depois, os complementos na ordem do catálogo:** RF24 (cancelar inscrição), RF25 (lista de espera)
   e RF26 (inscritos da turma), com 6 pontos. O RF24 também elimina um dos procedimentos provisórios do
   MVP ([10.2](../10-mvp/index.md#enquanto-os-complementos-nao-entram)).
3. **No Fechamento, só se a Sprint 8 cumprir os itens 1 e 2:** RF15 e RF17, que eliminam os outros
   procedimentos provisórios. O compromisso mínimo do Fechamento (homologação, T03 e T04) fica
   protegido, mesmo que nada do adicional entre ([6.5](#65-fechamento-minimo-e-adicional)).

Os demais RFs da Sprint 8 (RF13, RF32 a RF34, RF36, RF38, RF43, RF45, RF21, RF22, RF35 e RF37) e os 6
do Fechamento (RF01 a RF05 e RF44) deixam de ter previsão neste semestre. A proposta é confirmada com
Makio na revisão da Sprint 8 (30/11) e comunicada ao professor na mesma revisão.

**Realizado até 30/11.** O replanejamento acima registra o plano de 27/11. A Sprint 8 entregou mais do que ele
previa: os itens 1 a 3 e também os RFs que tinham ficado sem previsão foram implementados e publicados em
homologação ([6.2](#62-sprints-previsto-realizado)).

Se o realizado de uma sprint ficar abaixo do previsto, os itens do fim da ordem do catálogo (valor 2:
relatórios de frequência, painel, histórico de alterações e portal) são comunicados ao professor e ao
cliente na mesma revisão.

!!! warning "Sprint 7 abaixo do previsto"
    Os 8 RFs da Sprint 6 seguiram para a Sprint 7 e passaram na DoD em 16/11. Dos 12 RFs da Sprint 7,
    a verificação de 16/11 marcou todos como concluídos, mas a reconciliação de 27/11 (issue #101)
    mostrou que 6 não tinham evidência de RNFs obrigatórios (RNF16 e RNF03). O acumulado real é de
    14 de 43, e não 20. Por isso a Sprint 8 foi replanejada acima.

### 6.4 Portão de liberação para uso real

Nenhum dado real (doadores, famílias, participantes) entra no sistema antes de todas as condições
abaixo serem verificadas e registradas. A verificação é feita ao final da Sprint 6 (antes dos dados
reais de doadores) e repetida ao final da Sprint 7 (antes dos dados reais de famílias e crianças).

As verificações previstas para o fim da Sprint 6 e da Sprint 7 não foram feitas nessas datas. A
primeira conferência é de 27/11/2026:

| Condição | Como verificar | Situação em 27/11 | Evidência |
| :--- | :--- | :---: | :--- |
| Backup testado | Restauração de uma cópia de segurança feita com sucesso em ambiente de teste (RNF05) | ✖ | Procedimento descrito no `sistema/README.md`; a restauração ainda não foi feita e registrada |
| Controle de acesso | Testes automatizados das políticas de acesso por perfil passando (RNF07, campo *Agentes* das fichas no [catálogo](../08-requisitos/index.md#perfil-voluntario)) | ✔ | 42 testes de banco (`sistema/supabase/tests`) passando no CI ([execução de 24/11](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-MaesGuerreiras/actions/runs/45305751683)) e na homologação em 27/11; detalhe em [13.8](../13-dor-dod/index.md#138-reconciliacao-da-dod-27112026) |
| Consentimento | RF42 concluído pela DoD (RN19) | ✔ | Caixa `DoD RF42` na issue #35 (16/11) |
| Procedimentos provisórios | Os ajustes feitos pela equipe a pedido da Coordenação enquanto os complementos não entram ([10.2](../10-mvp/index.md#enquanto-os-complementos-nao-entram)) validados com a associação e registrados em ata | ✖ | Ainda não apresentados à associação |
| Autorização institucional | Autorização da coordenação para uso de dados reais registrada em ata | ✖ | — |

**O portão continua fechado.** Até ele ser liberado, o MVP é um resultado em homologação com dados
fictícios, e não uma autorização para operar com dados reais.

Até o portão ser liberado, os testes usam apenas dados sintéticos.

### 6.5 Fechamento: mínimo e adicional

**Data de corte de código: 04/12/2026.** Depois dela, nenhuma funcionalidade nova entra; o tempo
restante é só da transição.

| Compromisso mínimo (protegido) |
| :--- |
| Homologação de todos os RFs concluídos, com a coordenação |
| T03 – Treinamento e manual de uso |
| T04 – Titularidade das contas (Supabase, deploy, domínio) e backup final conferido |
| Aceite formal da transição |

**Adicional: nenhum item pendente.** O adicional mudou entre os planos: RF01 a RF05 e RF44 no plano de 17/11, e
RF15 e RF17 no replanejamento de 27/11. Todos foram implementados na Sprint 8, então o Fechamento fica só com o
compromisso mínimo.

### 6.6 Marcos da disciplina (restrição externa)

Os marcos acadêmicos não são entregas do produto. Eles aparecem aqui porque limitam o tempo
disponível da equipe:

- Apresentação dos trabalhos: 24/11 a 26/11 (Sprint 8) e 01/12 a 03/12 (Fechamento).
- Revisão de notas e menções: 08/12 a 10/12 (Fechamento).

## 7. Interação entre Equipe e Cliente

### 7.1 Composição da Equipe

A equipe de desenvolvimento é composta por:

| Papel | Descrição | Responsável | Participantes |
| :--- | :--- | :--- | :--- |
| Gerente de Projeto / Scrum Master | Coordena o projeto, garante a comunicação com Makio (e, por ele, com a coordenação) e controla prazos e entregas das sprints. | Luan | Isabella |
| Desenvolvedor(a) Front-end | Responsável pela interface do portal e do painel administrativo, em Nuxt.js, com foco na simplicidade exigida pela coordenação. | Isabella | Vitor, Pedro |
| Desenvolvedor(a) Back-end | Implementa a lógica de negócio, a integração com o Supabase (banco de dados e autenticação) e as server routes em Nuxt.js, incluindo o controle de perfis de acesso. | Luis | Luan, Vitor |
| Analista de Requisitos | Conduz o processo de Engenharia de Requisitos (elicitação, análise e consenso, declaração, verificação e validação, organização e atualização, seção [5](#5-engenharia-de-requisitos)) a cada sprint, define os requisitos funcionais e não funcionais e garante que as regras da associação (senhas, rodízio, 3 faltas) sejam atendidas. | Ian | Isabella, Pedro |
| Analista de QA | Garante a qualidade do produto, testando os fluxos críticos: registro de doações, chamada e  geração de relatórios. | Pedro | Luan, Ian |

#### Integrantes

<div class="team-grid">
	<article class="team-card">
		<img class="team-card__photo" src="https://github.com/luanludry.png?size=240" alt="Foto de Luan no GitHub" loading="lazy" />
		<h3 class="team-card__name">Luan</h3>
		<a class="team-card__handle" href="https://github.com/luanludry" target="_blank" rel="noopener noreferrer">@luanludry</a>
		<p class="team-card__role">Gerente de Projeto / Scrum Master</p>
	</article>

	<article class="team-card team-card--placeholder">
		<img class="team-card__photo" src="https://github.com/IsaLL24.png?size=240" alt="Foto de Isabella no GitHub" loading="lazy" />
		<h3 class="team-card__name">Isabella</h3>
		<a class="team-card__handle" href="https://github.com/IsaLL24" target="_blank" rel="noopener noreferrer">@IsaLL24</a>
		<p class="team-card__role">Desenvolvedora Front-end</p>
	</article>


    <article class="team-card">
        <img class="team-card__photo" src="https://github.com/Luiskr34.png?size=240" alt="Foto de Luis no GitHub" loading="lazy" />
        <h3 class="team-card__name">Luis</h3>
        <a class="team-card__handle" href="https://github.com/Luiskr34" target="_blank" rel="noopener noreferrer">@Luiskr34</a>
        <p class="team-card__role">Desenvolvedor Back-end</p>
    </article>

	<article class="team-card">
		<img class="team-card__photo" src="https://github.com/ianpedersoli.png?size=240" alt="Foto de Ian no GitHub" loading="lazy" />
		<h3 class="team-card__name">Ian</h3>
		<a class="team-card__handle" href="https://github.com/ianpedersoli" target="_blank" rel="noopener noreferrer">@ianpedersoli</a>
		<p class="team-card__role">Analista de Requisitos (conduz o processo de ER)</p>
	</article>

    <article class="team-card">
        <img class="team-card__photo" src="https://github.com/PedroGomes-phgr.png?size=240" alt="Foto de Pedro no GitHub" loading="lazy" />
        <h3 class="team-card__name">Pedro</h3>
        <a class="team-card__handle" href="https://github.com/PedroGomes-phgr" target="_blank" rel="noopener noreferrer">@PedroGomes-phgr</a>
        <p class="team-card__role">Analista de QA</p>
    </article>

	<article class="team-card">
        <img class="team-card__photo" src="https://github.com/Vitorlustosa.png?size=240" alt="Foto do Vitor" loading="lazy" />
        <h3 class="team-card__name">Vitor</h3>
        <a class="team-card__handle" href="https://github.com/Vitorlustosa" target="_blank" rel="noopener noreferrer">@Vitorlustosa</a>
        <p class="team-card__role">Desenvolvedor Back-end</p>
    </article>
</div>

### 7.2 Comunicação

#### Ferramentas de Comunicação

- **WhatsApp:** canal principal de comunicação com a associação, por ser o meio que a coordenação já
  utiliza no dia a dia, tanto entre as voluntárias quanto para avisar a comunidade sobre as
  distribuições e novas turmas. Também será usado para a comunicação diária entre os integrantes da
  equipe.
- **Google Meet:** utilizado para reuniões da equipe e para as reuniões com Makio, por ser gratuito e de fácil acesso.
- **Microsoft Teams:** utilizado para reuniões internas da equipe e alinhamentos acadêmicos com a
  disciplina.
- **Google Docs:** utilizado para a produção colaborativa da documentação do projeto entre os
  integrantes da equipe.
- **GitHub Projects:** [quadro da equipe](https://github.com/orgs/mdsreq-fga-unb/projects/131){target="_blank"} com as issues de cada sprint,
  o responsável e a situação (A fazer, Em andamento, Pronto). O que construir e em que ordem fica no [catálogo integrado](../08-requisitos/index.md).

#### Eventos e frequência

| Evento | Frequência | Participantes | Para quê |
| :--- | :--- | :--- | :--- |
| Reunião de acompanhamento da equipe | Semanal *(confirmar: a versão anterior da seção 5 previa reuniões diárias)* | Equipe | Alinhar progresso, obstáculos e prioridades da sprint em andamento |
| Planejamento da sprint | Início de cada sprint de 2 semanas | Equipe | Selecionar do catálogo os requisitos que passam na DoR |
| Revisão da sprint | Fim de cada sprint | Equipe e Makio | Makio usa as funcionalidades em homologação e as mostra à coordenação; o retorno atualiza o catálogo |
| Retrospectiva | Fim de cada sprint | Equipe | O que funcionou, o que melhorar e [lições aprendidas](../15-licoes/index.md) |
| Conversa com Makio | Contínua, por WhatsApp | Equipe e Makio | Dúvidas rápidas e ajustes; Makio consulta a coordenação quando a decisão é dela |

#### Registro dos eventos por sprint

| Sprint | Planejamento | Revisão | Retrospectiva |
| :--- | :--- | :--- | :--- |
| Sprint 6 (20/10 a 02/11) | Sem ata. O planejado está nas issues #32 a #36 (abertas em 27/10) | [Protótipo, 26/10](../00-atas/index.md#ata-de-26102026) · [validação em homologação, 02/11](../00-atas/index.md#ata-de-02112026) | 10/11/2026, ata *a registrar* · [gravação](../00-evidencias/index.md#retrospectiva-da-sprint-6-10112026) |
| Sprint 7 (03/11 a 16/11) | Sem ata. O planejado está nas issues #62 a #66 (abertas em 09/11); entrega do MVP fixada em 16/11/2026 | [Validação em homologação, 15/11](../00-atas/index.md#ata-de-15112026) · [gravação](../00-evidencias/index.md#validacao-da-sprint-7-com-makio-15112026) | Sem registro próprio |
| Sprint 8 (17/11 a 30/11) | Sem ata. O planejado está nas issues #108 a #131; replanejamento de 27/11 em [6.3](#63-velocidade-necessaria) | [Validação do RF29 e do RF30, 28/11](../00-atas/index.md#ata-de-28112026) · [revalidação do RF27, do RF29 e do RF30, 30/11](../00-atas/index.md#ata-de-30112026) · validação final com Makio em 30/11, com gravação na página de [Evidências](../00-evidencias/index.md) | Sem registro próprio |

Até a Sprint 5, planejamento, revisão e retrospectiva não tiveram registro próprio; as decisões da
época estão nas [atas](../00-atas/index.md) de 22/09 e 28/09.

### 7.3 Processo de Validação

O produto é verificado pela equipe e validado com a associação antes de cada entrega parcial
(seção [6](#6-cronograma-e-entregas)), para que atenda às expectativas da coordenação e à realidade
da comunidade atendida. As técnicas e os resultados de cada uma estão em
[5.4](#54-verificacao-e-validacao-dos-requisitos). A avaliação ocorre em três níveis:

- **Verificação pela equipe:** a equipe confere, por meio de checklists e testes, se cada funcionalidade
  atende aos critérios de aceitação da ficha e à [DoD](../13-dor-dod/index.md),
  com atenção especial à proteção dos dados pessoais e à correção dos relatórios.
- **Validação com a coordenação:** a cada revisão de sprint, Makio testa as funcionalidades entregues;
  depois, na associação, ele as mostra à coordenadora responsável pela frente e traz o retorno dela,
  que é registrado em ata.
- **Validação em uso real:** sempre que possível, a funcionalidade é testada durante a própria
  operação (uma coordenadora registra as doações de uma semana, ou a chamada é feita pelo
  sistema em um dia de Reforço Escolar). Esse é o teste decisivo: se o registro digital não for mais
  rápido e simples que o caderno, a funcionalidade precisa ser revista antes de seguir adiante.

Essa validação contínua garante que o produto evolua alinhado às necessidades reais da Associação
Mães Guerreiras, reduzindo o risco de retrabalho e, principalmente, o risco de a ferramenta ser
abandonada em favor dos controles manuais que ela pretende substituir.
