---
title: Automação Contábil e Inteligência Artificial Aplicada a Processos
summary: Validações contábeis automatizadas com apoio de IA — incluindo verificação de mapeamentos entre planos de contas — e agentes baseados em LLMs para tarefas repetitivas, apoiados em anos de experiência em processos contábeis.
order: 3
kind: corporate
categories: [Automation, Data Engineering, Project Leadership]
stack: [Python, SQL, LLMs, Agentes de IA, APIs REST, BigQuery]
role: Desenho e desenvolvimento das automações; gestão de projetos de automação (ROIT)
context: Auditoria independente e consultoria contábil
period: 2022 – 2026
diagram:
  title: Fluxo de validação assistida por IA
  stages:
    - label: Dados contábeis
      items: [Planos de contas, Mapeamentos de-para, Demonstrações financeiras]
    - label: Regras
      items: [Validações em SQL e Python, Amarração entre estruturas]
    - label: Assistência de IA
      items: [Agente com LLM, Sugestão de correções]
    - label: Revisão
      items: [Análise do especialista, Aprovação]
    - label: Resultado
      items: [Base validada, Pendências rastreáveis]
---

## Visão geral

Iniciativas de automação aplicadas a processos contábeis em dois momentos da carreira: na **ROIT**, como gestor de projetos de inovação e automação de processos contábeis; na **Planning**, desenvolvendo automações de validações contábeis com apoio de Inteligência Artificial e agentes baseados em LLMs integrados a ferramentas e fontes de dados.

## Contexto de negócio

Processos contábeis envolvem conferências repetitivas: verificar se estruturas estão corretamente relacionadas, se mapeamentos entre planos de contas estão consistentes e se as demonstrações refletem os dados de origem. São tarefas que exigem conhecimento técnico, mas consomem tempo de especialistas.

## Problema

Validações manuais são lentas, dependem da experiência de cada analista e tornam difícil manter um padrão uniforme quando o número de empresas analisadas cresce.

## Objetivos

- Automatizar validações recorrentes com regras explícitas.
- Usar IA para sugerir correções e acelerar a análise, sem retirar a decisão do especialista.
- Reduzir tarefas repetitivas em processos operacionais e analíticos.

## Minha responsabilidade

- **ROIT:** condução de projetos de inovação e automação de processos contábeis, com levantamento de requisitos junto às áreas de negócio.
- **Planning:** desenvolvimento de automações de validações contábeis — incluindo validação de mapeamentos de-para entre planos de contas — e de agentes de IA baseados em LLMs.

## Arquitetura e fluxo

O fluxo conceitual combina **regras determinísticas** (SQL e Python) com **assistência de IA**: as regras identificam inconsistências; o agente sugere correções com base no contexto contábil; o especialista revisa e aprova. O resultado é uma base validada com pendências rastreáveis.

## Principais desafios

- Traduzir conhecimento contábil tácito em regras verificáveis.
- Definir onde a IA agrega valor e onde regras fixas são mais seguras.
- Manter a explicabilidade das sugestões para quem precisa aprová-las.

## Decisões técnicas

- **Regras primeiro, IA depois:** o que pode ser verificado de forma determinística não depende de modelo de linguagem.
- **IA como apoio à decisão:** sugestões são revisadas por especialistas antes de qualquer alteração.
- **Integração com fontes de dados e ferramentas**, para que o agente trabalhe com o contexto real de cada análise.

## Gestão e liderança

A experiência como gestor de projetos na ROIT — levantando requisitos, priorizando iniciativas e aproximando tecnologia e áreas contábeis — estruturou a forma de conduzir automações: começar pelo processo, medir o esforço manual e automatizar o que é recorrente e bem definido.

## Qualidade e governança

- Separação entre identificação automática e aprovação humana.
- Pendências registradas para acompanhamento.
- Nenhum dado de cliente é exibido neste estudo de caso.

## Resultados

- **Qualitativos:** processos contábeis mais estruturados e automação de validações que antes dependiam integralmente de conferência manual.
- **Quantitativos:** não publicados nesta versão — os indicadores de ganho estão pendentes de validação.

## Aprendizados

IA aplicada a processos contábeis funciona melhor quando cercada por regras claras e revisão especializada. O ganho real vem da combinação entre domínio contábil, engenharia de dados e uso criterioso de LLMs.
