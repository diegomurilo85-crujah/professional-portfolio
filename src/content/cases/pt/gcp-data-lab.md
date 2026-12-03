---
title: Laboratório de Engenharia de Dados em Google Cloud
summary: Laboratório técnico pessoal de um pipeline de eventos ponta a ponta. Já implementado — geração de dados sintéticos em Python com gravação NDJSON particionada e metadados de linhagem. Próximas etapas — Cloud Storage e camadas no BigQuery.
order: 6
kind: lab
categories: [Cloud, Data Engineering]
stack: [Python, NDJSON, Google Cloud Platform, Cloud Storage, BigQuery, Git]
role: Projeto individual de estudo
context: Laboratório técnico pessoal (não corporativo)
period: Em desenvolvimento (dez/2026)
diagram:
  title: Arquitetura-alvo do laboratório
  stages:
    - label: Geração
      items: [Dados sintéticos em Python, Clientes · pedidos · eventos]
    - label: Arquivos brutos
      items: [NDJSON particionado, ingestion_date / run_id]
    - label: Landing
      items: [Google Cloud Storage]
      planned: true
    - label: BigQuery
      items: [Raw → Curated → Analytics]
      planned: true
    - label: Orquestração
      items: [Cloud Run, Scheduler, Workflows]
      planned: true
---

## Visão geral

Projeto de estudo pessoal para construir, de forma incremental, um pipeline de dados ponta a ponta em Google Cloud Platform: ingestão, armazenamento, transformação, orquestração e qualidade de dados. **É um laboratório técnico, distinto das experiências corporativas**, e está em desenvolvimento.

## Objetivos

- Praticar engenharia de dados em GCP com um fluxo completo e reprodutível.
- Aplicar boas práticas de ingestão: particionamento, linhagem e idempotência.
- Evoluir até camadas Raw, Curated e Analytics no BigQuery, com testes de qualidade.

## O que já está implementado

Verificável no código do projeto:

- **Gerador de dados sintéticos em Python** para três entidades relacionadas — clientes, pedidos e eventos de pedido —, com integridade referencial entre elas por construção.
- **Gravação em NDJSON** (um registro JSON por linha), formato adequado para carga em BigQuery.
- **Particionamento no estilo Hive** por `ingestion_date=` e `run_id=`, preparando o terreno para cargas incrementais e reprocessamento.
- **Metadados de linhagem** em cada registro (`run_id` e `ingested_at`), permitindo rastrear a execução de origem.
- **Gravação sem sobrescrita**: cada arquivo é criado em modo exclusivo, evitando que uma reexecução apague dados já gerados.

## Em andamento

Atividades práticas e estudos já iniciados no âmbito de uma mentoria em GCP, ainda em consolidação:

- Projeto GCP dedicado, configuração do `gcloud`, alerta de orçamento e bucket no Cloud Storage.
- Estudos sobre processamento batch versus streaming.
- Comparação entre JSON, NDJSON e Parquet para cada etapa do pipeline.
- Regras de deduplicação e regras de negócio para a camada Curated.

## Roadmap de evolução

Componentes planejados e **ainda não implementados**:

- Carga dos arquivos brutos no Cloud Storage (landing zone).
- Tabelas Raw, Curated e Analytics no BigQuery, com deduplicação por chave e `ingested_at`.
- Conversão para Parquet nas camadas tratadas.
- Execução em Cloud Run com Cloud Scheduler e Workflows; Pub/Sub para eventos.
- Empacotamento em Docker e CI com GitHub Actions.
- Testes de qualidade de dados e monitoramento.
- IAM com Service Accounts de privilégio mínimo para cada componente.

## Decisões técnicas

- **NDJSON na camada bruta:** simples de gerar, legível e aceito nativamente pelo BigQuery; Parquet fica para as camadas tratadas.
- **`run_id` em caminho e registro:** cada execução é identificável e pode ser reprocessada ou descartada isoladamente.
- **Custo sob controle desde o início:** alerta de orçamento configurado antes de qualquer recurso de processamento.

## Resultados

- **Status:** em desenvolvimento. A etapa de geração e gravação local está funcional; as etapas em nuvem estão no roadmap.
- Nenhuma métrica de desempenho é apresentada, pois o pipeline ainda não está completo.

## Aprendizados

Desenhar a camada bruta pensando em linhagem e idempotência desde o primeiro script reduz muito a complexidade das etapas seguintes — deduplicação, reprocessamento e auditoria ficam muito mais simples.
