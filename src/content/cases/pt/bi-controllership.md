---
title: Business Intelligence e Controladoria Corporativa
summary: Dashboards e modelos semânticos em Power BI para análises contábeis, fiscais e gerenciais — unindo DAX e modelagem dimensional à leitura de DRE, balanço e indicadores financeiros.
order: 4
kind: corporate
categories: [Business Intelligence, Project Leadership]
stack: [Power BI, DAX, SQL, Modelagem dimensional, BigQuery]
role: Desenvolvimento de soluções de BI e condução de projetos de BI
context: Consultoria contábil e auditoria independente; projetos acadêmicos do MBA
period: 2022 – 2026
demo: dre
diagram:
  title: Da contabilidade ao indicador
  stages:
    - label: Dados contábeis
      items: [Saldos e lançamentos, Plano de contas, Centros de resultado]
    - label: Modelo semântico
      items: [Esquema estrela, Dimensão calendário, Hierarquia de contas]
    - label: Medidas DAX
      items: [DRE gerencial, Margens, Variações por período]
    - label: Visualização
      items: [Dashboards executivos, Análises de detalhe]
    - label: Decisão
      items: [Controladoria, Gestão, Auditoria]
---

## Visão geral

Soluções de Business Intelligence aplicadas a controladoria e contabilidade: modelos semânticos, medidas DAX e dashboards que transformam dados contábeis em informação para gestão. A experiência vem da condução de projetos de BI na ROIT, do desenvolvimento de indicadores e visualizações de ECD/ECF na Planning e de projetos práticos do MBA em BI & Analytics.

## Contexto de negócio

Gestores e auditores precisam ler resultados com rapidez — DRE, balanço, fluxo de caixa, margens e variações — e aprofundar a análise quando algo foge do esperado. Um bom painel financeiro depende de duas competências: técnica de modelagem e entendimento de controladoria.

## Problema

Relatórios contábeis tradicionais são estáticos e pouco navegáveis. Sem um modelo semântico bem definido, cada análise recalcula os números de um jeito, e a confiança no indicador se perde.

## Objetivos

- Construir modelos semânticos únicos e reutilizáveis.
- Padronizar medidas financeiras em DAX.
- Entregar dashboards executivos com caminho claro até o detalhe.

## Minha responsabilidade

- **ROIT:** condução de projetos de Business Intelligence e desenvolvimento de dashboards gerenciais para as áreas de negócio.
- **Planning:** implementação de visualizações no Power BI para análise de dados contábeis e fiscais (ECD/ECF) e desenvolvimento de indicadores.
- **MBA:** projetos com exploração de dados em SQL, modelagem estrela no Power BI, dimensão de datas com papéis múltiplos (*role-playing dimension*) e dicionário de medidas DAX.

## Arquitetura e fluxo

Dados contábeis são organizados em esquema estrela, com dimensão calendário e hierarquia do plano de contas. As medidas DAX implementam a lógica da DRE gerencial, margens e variações, consumidas por dashboards executivos e análises de detalhe.

## Principais desafios

- Representar a hierarquia do plano de contas e o sinal correto de receitas e despesas.
- Garantir que totais do dashboard batam com as demonstrações de origem.
- Equilibrar visão executiva e necessidade de detalhe para auditoria.

## Decisões técnicas

- **Modelo estrela** em vez de tabelas planas, para medidas consistentes em qualquer recorte.
- **Medidas centralizadas** em DAX, documentadas em dicionário, evitando cálculos duplicados em visuais.
- **Dimensão calendário dedicada**, com suporte a múltiplas datas por fato.

## Qualidade e governança

- Conferência dos totais do modelo contra as demonstrações contábeis.
- Dicionário de medidas como documentação viva do modelo.
- Demonstrações públicas sempre com dados fictícios.

## Resultados

- **Qualitativos:** disponibilização de soluções analíticas às áreas de negócio e fortalecimento da integração entre tecnologia e controladoria.
- **Quantitativos:** não publicados — quantidade de painéis e usuários não validada para divulgação.
- **Demonstração:** o painel acima é ilustrativo, construído com dados fictícios, para mostrar a abordagem de DRE gerencial.

## Aprendizados

Formação em controladoria muda a forma de construir BI: o dashboard deixa de ser um conjunto de gráficos e passa a ser uma leitura estruturada do resultado da empresa.
