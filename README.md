# Resource Scheduling

Demonstração independente de uma plataforma de gestão de alocações e disponibilidade de equipes, inspirada em um projeto corporativo que desenvolvi com apoio de inteligência artificial. O repositório utiliza dados sintéticos e não contém o código original da empresa.

## Contexto e objetivo

A consulta de diferentes agendas para identificar onde os colaboradores estão alocados, acompanhar férias e verificar disponibilidade exige trabalho manual. O projeto corporativo surgiu para centralizar essas informações e facilitar o planejamento das equipes, reduzindo consultas repetitivas e a dispersão de informações.

## Projeto corporativo

- Integração de Google Calendar e Google Sheets utilizando Google Apps Script.
- Consolidação de eventos de dia inteiro, alocações e férias.
- Painel com visão geral, agenda, equipe e clientes.
- Indicadores de situação atual, próximas alocações e disponibilidade.
- Desenvolvimento de interface web com HTML, CSS e JavaScript.

## Demonstração disponível neste repositório

- Indicadores de colaboradores alocados, disponíveis, em férias, indisponíveis e com conflitos.
- Filtro por equipe e navegação por data.
- Visão de sete dias e próximas alocações em 14 dias.
- Detecção de sobreposição de alocações e ausências.
- Importação local de snapshots JSON com validação de registros.
- Adaptador opcional em Apps Script para leitura de calendários autorizados e publicação de um snapshot em uma planilha.

A demonstração abre localmente com dados fictícios. O adaptador não é executado pelo painel, não exige credenciais na demonstração e ainda precisa ser validado em uma conta Google de teste.

## Arquitetura

```mermaid
flowchart LR
 A[Google Sheets: cadastro de equipe] --> B[Apps Script]
 C[Google Calendar: eventos autorizados] --> B
 B --> D[Snapshot JSON na planilha]
 E[Dados fictícios] --> F[Motor de regras JS]
 D -->|Importação manual| F
 F --> G[Dashboard e agenda]
```

A separação entre coleta e apresentação permite utilizar um snapshot sem consultar calendários a cada interação. A importação no painel é manual nesta versão. Não há agendamento automático ou sincronização bidirecional implementados aqui.

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| Google Apps Script | Adaptador de integração |
| Google Calendar / CalendarApp | Leitura de eventos autorizados |
| Google Sheets / SpreadsheetApp | Cadastro de equipe e armazenamento do snapshot |
| JavaScript | Normalização, regras de negócio e indicadores |
| HTML e CSS | Interface web |
| JSON | Formato de intercâmbio de dados |
| Node.js | Testes automatizados, opcional |

## Como executar

1. Baixe ou clone o repositório.
2. Abra `index.html` no navegador. Não é necessário instalar dependências.
3. Use a data de referência (23/11/2026) e os filtros para explorar a base fictícia.

Para executar os testes, com Node.js 18 ou superior:

```sh
node --test test_scheduler.js
```

## Integração opcional com Google Workspace

Use somente uma planilha e calendários próprios de teste, com dados fictícios. O adaptador usa serviços nativos do Apps Script, não a API REST do Calendar diretamente.

1. Crie uma planilha com aba `Equipe` e cabeçalhos exatos: `id`, `nome`, `equipe`, `calendarId`.
2. Em Extensões > Apps Script, copie o conteúdo de `Code.gs`.
3. Configure o fuso do projeto e dos calendários como `America/Sao_Paulo`. O exemplo utiliza o deslocamento UTC-03:00 e uma janela de 30 dias.
4. Crie eventos de dia inteiro com prefixos `[ALOCACAO]`, `[FERIAS]` ou `[INDISPONIVEL]` em calendários de teste.
5. Execute `gerarSnapshot` e revise as permissões solicitadas.
6. Copie o JSON da célula `Snapshot!A1` para um arquivo `.json` e importe no painel.

O adaptador exporta apenas eventos explicitamente identificados pelos prefixos acima. Não inclui IDs de calendário. Títulos e nomes ainda podem conter dados pessoais: não compartilhe snapshots reais. A coleta falha antes de substituir o snapshot quando um calendário está inacessível. A exportação é limitada a 49.000 caracteres por célula.

## Desafios técnicos

- Consolidar dados provenientes de diferentes calendários.
- Tratar corretamente eventos de dia inteiro e datas finais exclusivas.
- Diferenciar férias, disponibilidade e alocações.
- Identificar conflitos de agenda sem duplicar a contagem de colaboradores.
- Preservar informações ao ocorrer uma falha na coleta.
- Reduzir consultas recorrentes e explorar estratégias de atualização por snapshot.

Disponibilidade significa ausência de eventos registrados na data, não garantia de capacidade contratual. O painel inclui todos os dias, inclusive finais de semana, e não calcula horas trabalhadas.

## Utilização de inteligência artificial

Utilizei IA como apoio ao desenvolvimento, à exploração das integrações do Google Workspace, à interpretação de erros e à construção de regras de tratamento dos dados e interfaces. A IA foi utilizada como ferramenta de desenvolvimento; não há modelo de linguagem integrado ao painel demonstrativo.

## Impacto e participação

O objetivo do projeto corporativo é reduzir controles manuais, facilitar a visualização das alocações e apoiar o planejamento das equipes. Participei do desenvolvimento da solução, das integrações e da evolução da interface. Não apresento estimativas de economia de tempo sem medição validada.

## Privacidade e status

Todos os dados de exemplo são fictícios. Nenhuma integração corporativa, segredo ou credencial é incluída. Esta versão foi criada para portfólio com auxílio de IA e precisa de revisão e compreensão do código por seu responsável antes de divulgação.
