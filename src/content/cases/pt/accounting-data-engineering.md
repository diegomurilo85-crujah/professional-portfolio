---
title: Engenharia de Dados Contábeis e Financeiros
summary: Extração de dados de ERP com SQL complexo, tratamento de duplicidades e modelagem analítica para ECD e ECF — estruturando bases contábeis e fiscais para consumo em BigQuery e Power BI.
order: 2
kind: corporate
categories: [Data Engineering, Business Intelligence]
stack: [SQL, Oracle, TOTVS Protheus, BigQuery, Python, Modelagem dimensional, Power BI]
role: Engenharia e modelagem de dados
context: Empresa de auditoria independente
period: 2023 – 2026
diagram:
  title: Pipeline de dados contábeis
  stages:
    - label: Fontes
      items: [ERP Oracle / TOTVS Protheus, Escriturações ECD e ECF]
    - label: Extração
      items: [SQL complexo, Consultas otimizadas]
    - label: Tratamento
      items: [Deduplicação, Padronização, Validações]
    - label: Modelo analítico
      items: [Fatos de saldos e lançamentos, Dimensões de contas, empresas e períodos]
    - label: Disponibilização
      items: [BigQuery, Power BI]
---

## Visão geral

Conjunto de trabalhos de engenharia de dados voltados a informações contábeis e fiscais: extração de dados de ERP, tratamento de inconsistências e modelagem das escriturações digitais **ECD** (Escrituração Contábil Digital) e **ECF** (Escrituração Contábil Fiscal) para análise.

## Contexto de negócio

Dados contábeis têm regras próprias: plano de contas, natureza de saldos, períodos de competência e obrigações fiscais. Para analisá-los com segurança, não basta extrair tabelas — é preciso entender como a contabilidade se organiza e refletir essa lógica no modelo de dados.

## Problema

- Dados de ERP distribuídos em estruturas complexas, com consultas pesadas e registros duplicados.
- Escriturações ECD e ECF em formato voltado ao cumprimento de obrigações, não à análise.

## Objetivos

- Extrair dados de ERP de forma confiável e performática.
- Eliminar duplicidades e padronizar estruturas.
- Modelar ECD e ECF em bases analíticas prontas para visualização.

## Minha responsabilidade

- Desenvolvimento de consultas SQL complexas para extração, integração e transformação de dados do ERP (Oracle / TOTVS Protheus).
- Otimização de consultas e tratamento de duplicidades.
- Participação na modelagem das bases de ECD e ECF e na implementação de visualizações no Power BI.

## Arquitetura e fluxo de dados

O diagrama acima resume o fluxo conceitual: dados de ERP e das escriturações são extraídos via SQL, passam por tratamento (deduplicação, padronização e validações) e alimentam um modelo analítico com fatos de saldos e lançamentos e dimensões de contas, empresas e períodos, disponibilizado para consumo em BigQuery e Power BI.

## Principais desafios

- **Performance:** consultas sobre grandes estruturas de ERP exigem atenção a filtros, junções e granularidade.
- **Duplicidades:** registros repetidos distorcem saldos; o tratamento precisa ser determinístico e auditável.
- **Semântica contábil:** o modelo precisa respeitar a hierarquia do plano de contas e a natureza dos saldos.

## Decisões técnicas

- Definição explícita de granularidade antes de construir cada tabela analítica.
- Regras de deduplicação baseadas em chaves de negócio, e não apenas em igualdade de linhas.
- Modelagem dimensional para separar medidas (saldos, movimentos) de contexto (conta, empresa, período).

## Qualidade e governança

- Conferência de saldos e totais entre origem e destino.
- Tratamento de duplicidades documentado como regra de negócio.
- Reaproveitamento das mesmas bases por diferentes análises, evitando versões paralelas dos números.

## Resultados

- **Qualitativos:** bases analíticas estruturadas para dados contábeis e fiscais, com consultas otimizadas e duplicidades tratadas.
- **Quantitativos:** não publicados — volumes e tempos de processamento são confidenciais.

## Aprendizados

Em dados contábeis, conhecimento de domínio é requisito técnico: entender conciliação e natureza de saldos evita erros de modelagem que nenhum teste genérico detecta.
