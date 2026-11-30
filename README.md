# Resource Scheduling | Gestão de Alocação de Equipes

Plataforma web para gestão de alocações, disponibilidade e planejamento de equipes, integrada ao Google Workspace. O projeto corporativo reúne informações de diferentes calendários em um único painel e incorpora um assistente de inteligência artificial com Gemini para consultas em linguagem natural sobre a operação.

## Contexto e objetivo

O acompanhamento das alocações exigia consultar agendas individuais, conferir visitas a clientes, verificar períodos de férias e cruzar informações de diferentes fontes. Desenvolvi uma solução para automatizar essa consolidação e permitir que gestores e equipes consultem os dados de maneira centralizada, reduzindo verificações repetitivas e facilitando o planejamento de recursos.

## Plataforma corporativa

![Dashboard de alocação de equipes](agenda-alocacao.png)

*Captura da interface corporativa, com identificações e indicadores internos ocultados.*

- Dashboard com indicadores de alocação, férias, disponibilidade e próximas visitas.
- Visões de agenda, equipe e clientes, com filtros para acompanhamento operacional.
- Integração com calendários individuais do Google Calendar e cadastros de colaboradores e clientes no Google Sheets.
- Identificação de visitas a clientes por regras de normalização dos títulos e aliases de clientes, distinguindo alocações confirmadas de previsões.
- Tratamento de eventos de dia inteiro, intervalos de datas e férias, com associação dos registros aos colaboradores.
- Organização dos dados em snapshots para evitar consultar novamente todos os calendários a cada interação com o painel.
- Assistente IA para exploração das informações operacionais em linguagem natural.

## Assistente de inteligência artificial — Gemini

Uma das principais evoluções da plataforma foi a implementação de um assistente integrado ao Google Gemini. Configurei o acesso à API no ecossistema Google Cloud e utilizei o Google Apps Script para realizar as chamadas HTTP, mantendo a chave de acesso nas propriedades do script, fora do frontend.

O objetivo é permitir que o usuário consulte informações da agenda sem precisar navegar manualmente pelos filtros e tabelas. A integração com o Gemini foi testada com retorno HTTP 200. O assistente corporativo está identificado na interface como beta.

### Regras e estrutura do agente

Desenvolvi instruções específicas para o contexto de alocação de equipes, com critérios para interpretar datas, colaboradores, módulos, clientes e situações operacionais. A arquitetura do assistente evoluiu para separar a interpretação em linguagem natural das regras determinísticas de negócio, reduzindo a dependência do modelo para calcular disponibilidade e evitando que ele invente registros.

- **Contexto controlado:** utilização de dados organizados a partir do snapshot da agenda, em vez de depender do conhecimento geral do modelo.
- **Interpretação da intenção:** identificação do tipo de consulta, como disponibilidade, alocações, clientes, férias, previsões e conflitos.
- **Filtros estruturados:** interpretação de períodos, nomes e equipes para direcionar a consulta aos registros relevantes.
- **Respostas estruturadas:** instruções para retorno em JSON, permitindo tratar os resultados programaticamente e apresentar respostas textuais ou informações para gráficos.
- **Validação e cálculo:** abordagem baseada em regras de negócio para calcular os resultados a partir dos dados da agenda. A IA atua como camada de interpretação; a fonte de referência continua sendo o conjunto de registros sincronizados.

### Exemplos de consultas previstas

- Quem da equipe de contabilidade está disponível na próxima terça-feira?
- Quais colaboradores estão alocados em determinado cliente nesta semana?
- Quem estará de férias no próximo mês?
- Quais são as próximas previsões de alocação?
- Existem conflitos entre compromissos e ausências em determinado período?

Esses exemplos descrevem o escopo de consultas do assistente corporativo; não representam uma bateria de testes de ponta a ponta de todas as intenções.

### Fluxo de integração

```text
Pergunta do usuário
        |
        v
Interface web / google.script.run
        |
        v
Google Apps Script --> Gemini API (HTTP / JSON)
        |                    |
        |<-- Interpretação ---+
        v
Validação dos filtros e regras operacionais
        |
        v
Snapshot da agenda --> Motor de cálculo --> Resposta ao usuário
```

## Arquitetura e automatização

No projeto corporativo, a integração com Google Calendar permite consolidar os eventos das agendas individuais. O Google Sheets centraliza os cadastros de referência e o Google Apps Script coordena a coleta, a normalização e a disponibilização dos dados ao painel web.

Durante o desenvolvimento, o volume de eventos e as consultas sequenciais aos calendários evidenciaram um gargalo de desempenho. A arquitetura evoluiu para trabalhar com snapshots, cache e atualização periódica por gatilhos, separando a coleta dos dados das consultas realizadas pela interface. Essa abordagem reduz chamadas repetidas aos serviços do Google e permite reaproveitar os dados na construção dos indicadores e no assistente IA.

```text
Google Calendar (agendas individuais) ----+
Google Sheets (cadastros de referência) ---+--> Apps Script
Informações de férias --------------------+        |
                                                   v
                                         Normalização dos eventos
                                                   |
                                                   v
                                          Snapshot / cache de dados
                                             |             |
                                             v             v
                                        Dashboard     Assistente IA
```

## Tecnologias e APIs

| Tecnologia / integração | Aplicação no projeto corporativo |
|---|---|
| Google Calendar API | Consulta de eventos e consolidação das agendas |
| Google Sheets | Cadastros e organização dos dados de referência |
| Google Apps Script | Backend, integração de serviços, processamento e gatilhos |
| Gemini API / Google Cloud | Interpretação de perguntas e geração de respostas estruturadas |
| UrlFetchApp | Requisições HTTP à API Gemini |
| PropertiesService | Armazenamento da configuração da chave de API no backend |
| google.script.run | Comunicação entre a interface web e o Apps Script |
| HTML, CSS e JavaScript | Dashboard, filtros, tabelas e interface do assistente |
| JSON | Intercâmbio de dados e estruturação das respostas |

## Implementação disponível no GitHub

Por confidencialidade, o código público é uma implementação independente, com dados de exemplo. Ele reproduz a lógica central de agendamento e disponibilidade, mas não inclui a integração Gemini nem o ambiente corporativo.

A versão disponível apresenta indicadores de alocação, férias, indisponibilidade e conflitos; filtros por equipe e data; visão de sete dias; próximas alocações em 14 dias; e importação de snapshots JSON. O adaptador `Code.gs` utiliza os serviços nativos `CalendarApp` e `SpreadsheetApp` para ler calendários autorizados e publicar o snapshot em uma planilha. A importação no painel é manual.

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Interface e estilos do painel |
| `dashboard.js` | Indicadores, filtros, tabelas e importação de snapshots |
| `scheduler.js` | Validação de registros, regras de disponibilidade e conflitos |
| `Code.gs` | Adaptador de integração com Google Calendar e Google Sheets |
| `sample-data.js` | Base de exemplo |
| `test_scheduler.js` | Testes automatizados das regras de negócio |

## Como executar

1. Baixe ou clone o repositório.
2. Abra `index.html` em um navegador moderno. Não é necessário instalar dependências.
3. Explore os indicadores e filtros utilizando a data de referência de 23/11/2026.

### Integração opcional com Google Workspace

1. Crie uma planilha de teste com a aba `Equipe` e os cabeçalhos `id`, `nome`, `equipe`, `calendarId`.
2. Em Extensões > Apps Script, copie o conteúdo de `Code.gs`.
3. Configure o fuso do projeto e dos calendários como `America/Sao_Paulo`.
4. Crie eventos de dia inteiro em calendários de teste usando os prefixos `[ALOCACAO]`, `[FERIAS]` ou `[INDISPONIVEL]`.
5. Execute `gerarSnapshot` e revise as permissões solicitadas.
6. Copie o JSON da célula `Snapshot!A1` para um arquivo `.json` e importe no painel.

O adaptador utiliza uma janela de 30 dias, publica o snapshot somente após concluir a leitura dos calendários e limita a exportação a 49.000 caracteres por célula. A integração em uma conta Google não foi testada nesta revisão.

## Testes automatizados

Com Node.js 18 ou superior:

```bash
node --test test_scheduler.js
```

Os nove testes passaram na revisão do código público, abrangendo contagem por situação, datas finais exclusivas, filtros por equipe, conflitos, próximas alocações e rejeição de registros inválidos ou duplicados.

## IA no desenvolvimento

Além da integração do Gemini como recurso da plataforma, utilizei inteligência artificial no desenvolvimento do software, na investigação de erros, no desenho das integrações e no aprimoramento das regras de negócio. O projeto combina automação de processos, integração de APIs e aplicação de modelos de linguagem a uma necessidade operacional real.
