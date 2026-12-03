---
title: Plataforma Integrada de Dados e Analytics
summary: Portal corporativo que centraliza, trata e disponibiliza dados contábeis e financeiros para análise — com atuação simultânea como Product Owner e responsável pela camada de dados.
order: 1
kind: corporate
categories: [Data Engineering, Project Leadership, Cloud]
stack: [SQL, Python, BigQuery, Google Cloud Platform, PostgreSQL, APIs REST, Power BI, Git]
role: Product Owner e desenvolvedor da camada de banco de dados e analytics
context: Empresa de auditoria independente
period: 2023 – 2026
diagram:
  title: Fluxo da plataforma
  stages:
    - label: Fontes
      items: [ERPs, Arquivos contábeis (ECD/ECF), APIs externas]
    - label: Ingestão
      items: [Python, APIs REST, Cargas automatizadas]
    - label: Armazenamento
      items: [PostgreSQL, BigQuery]
    - label: Transformação
      items: [SQL, ETL/ELT, Modelagem dimensional]
    - label: Consumo
      items: [Portal, Power BI, Indicadores]
---

## Visão geral

O Portal de Dados e Analytics é a plataforma corporativa que reúne informações contábeis e financeiras de diferentes origens, padroniza seu tratamento e as disponibiliza para análise. Atuei em dois papéis complementares: **Product Owner**, conduzindo requisitos, prioridades e a evolução das funcionalidades, e **desenvolvedor responsável pela camada de banco de dados e analytics**.

## Contexto de negócio

Empresas de auditoria trabalham com informações contábeis de muitas organizações, geradas por sistemas e formatos distintos. A qualidade das análises depende de dados consistentes, disponíveis no momento certo e estruturados de forma que as equipes de negócio consigam usá-los sem retrabalho.

## Problema

O tratamento dessas informações exigia esforço para reunir fontes heterogêneas, padronizar estruturas e garantir que os números usados nas análises fossem consistentes entre si.

## Objetivos

- Centralizar a ingestão de dados de diferentes origens.
- Padronizar transformação e modelagem para consumo analítico.
- Disponibilizar indicadores e bases confiáveis às áreas de negócio.
- Evoluir o produto de forma incremental, priorizando o que gera mais valor.

## Minha responsabilidade

- **Produto:** levantamento de requisitos com as áreas usuárias, definição de prioridades e condução da evolução das funcionalidades.
- **Engenharia:** desenvolvimento de bases, consultas SQL, processos ETL/ELT, APIs e indicadores com Python, BigQuery, GCP e Power BI.
- **Ponte negócio–tecnologia:** tradução de necessidades contábeis em modelos de dados.

## Escopo técnico e arquitetura

A arquitetura segue o fluxo fontes → ingestão → armazenamento → transformação → consumo, representado no diagrama acima de forma conceitual. A ingestão combina integrações via APIs REST e cargas automatizadas; o armazenamento utiliza PostgreSQL e BigQuery; a transformação é feita em SQL com modelagem orientada às perguntas de negócio; o consumo acontece no próprio portal, em dashboards Power BI e em indicadores.

## Principais desafios

- Heterogeneidade de fontes e estruturas contábeis.
- Equilibrar demandas de diferentes áreas em um mesmo backlog.
- Manter consistência entre o que a área de negócio espera ver e o que os dados de origem permitem calcular.

## Decisões técnicas

- **Modelagem a partir da pergunta de negócio:** os modelos foram desenhados a partir das análises contábeis necessárias, não da estrutura das fontes.
- **Origem separada do consumo:** dados recebidos das fontes e dados tratados para análise ficam em etapas distintas do pipeline ETL/ELT, o que facilita reprocessar e conferir resultados.
- **SQL como linguagem central de transformação**, com Python para ingestão e automação.

## Gestão e liderança

Como Product Owner, conduzi o ciclo de requisitos, priorização e acompanhamento das entregas, alinhando expectativas entre áreas de negócio e tecnologia. O papel duplo — produto e engenharia — permitiu decidir escopo com clareza sobre o custo técnico de cada funcionalidade.

## Estratégia de implementação

Evolução incremental: funcionalidades entregues em ciclos, validadas com as áreas usuárias e ajustadas antes da disponibilização ampla.

## Qualidade e governança

- Validações de consistência nas etapas de transformação.
- Homologação das entregas com as áreas usuárias.
- Segregação de dados por empresa (detalhada no estudo de caso de integração multiempresa).

## Resultados

- **Qualitativos:** contribuição para maior consistência, disponibilidade e eficiência no tratamento de informações contábeis e analíticas, apoiando controles e análises por meio de dados e automação.
- **Quantitativos:** não publicados — volumes e indicadores do ambiente são confidenciais.

## Aprendizados

Atuar como PO e engenheiro ao mesmo tempo mostrou que a maior alavanca de um produto de dados é a clareza do requisito: um modelo bem definido a partir da pergunta de negócio economiza mais retrabalho do que qualquer otimização posterior.
