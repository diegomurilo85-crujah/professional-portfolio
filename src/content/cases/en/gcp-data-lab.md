---
title: Google Cloud Data Engineering Lab
summary: A personal technical lab building an end-to-end event pipeline. Already implemented — synthetic data generation in Python with partitioned NDJSON output and lineage metadata. Next steps — Cloud Storage and BigQuery layers.
order: 6
kind: lab
categories: [Cloud, Data Engineering]
stack: [Python, NDJSON, Google Cloud Platform, Cloud Storage, BigQuery, Git]
role: Individual study project
context: Personal technical lab (not corporate)
period: In progress (Dec 2026)
diagram:
  title: Lab target architecture
  stages:
    - label: Generation
      items: [Synthetic data in Python, Customers · orders · events]
    - label: Raw files
      items: [Partitioned NDJSON, ingestion_date / run_id]
    - label: Landing
      items: [Google Cloud Storage]
      planned: true
    - label: BigQuery
      items: [Raw → Curated → Analytics]
      planned: true
    - label: Orchestration
      items: [Cloud Run, Scheduler, Workflows]
      planned: true
---

## Overview

A personal study project to incrementally build an end-to-end data pipeline on Google Cloud Platform: ingestion, storage, transformation, orchestration and data quality. **This is a technical lab, separate from my corporate experience**, and it is in progress.

## Objectives

- Practice data engineering on GCP with a complete, reproducible flow.
- Apply ingestion best practices: partitioning, lineage and idempotency.
- Grow into Raw, Curated and Analytics layers in BigQuery, with data quality tests.

## Implemented so far

Verifiable in the project code:

- **Synthetic data generator in Python** for three related entities — customers, orders and order events — with referential integrity by construction.
- **NDJSON output** (one JSON record per line), a format well suited to BigQuery loads.
- **Hive-style partitioning** by `ingestion_date=` and `run_id=`, setting up incremental loads and reprocessing.
- **Lineage metadata** on every record (`run_id` and `ingested_at`), so each record can be traced to its run.
- **No-overwrite writes**: each file is created in exclusive mode, so a rerun can never wipe previously generated data.

## In progress

Hands-on activities and studies already started as part of a GCP mentorship, still being consolidated:

- Dedicated GCP project, `gcloud` setup, budget alert and a Cloud Storage bucket.
- Batch versus streaming processing studies.
- Comparing JSON, NDJSON and Parquet for each pipeline stage.
- Deduplication and business rules for the Curated layer.

## Roadmap

Planned components, **not implemented yet**:

- Loading raw files into Cloud Storage (landing zone).
- Raw, Curated and Analytics tables in BigQuery, deduplicated by key and `ingested_at`.
- Parquet in the processed layers.
- Execution on Cloud Run with Cloud Scheduler and Workflows; Pub/Sub for events.
- Docker packaging and CI with GitHub Actions.
- Data quality tests and monitoring.
- IAM with least-privilege Service Accounts per component.

## Technical decisions

- **NDJSON in the raw layer:** easy to produce, human-readable and natively supported by BigQuery; Parquet is reserved for processed layers.
- **`run_id` in both path and record:** every run is identifiable and can be reprocessed or discarded on its own.
- **Cost under control from day one:** a budget alert set up before any compute resource.

## Results

- **Status:** in progress. Local generation and writing work; the cloud stages are on the roadmap.
- No performance metrics are shown because the pipeline is not complete yet.

## Lessons learned

Designing the raw layer for lineage and idempotency from the very first script greatly reduces the complexity of later stages — deduplication, reprocessing and auditing all become much simpler.
