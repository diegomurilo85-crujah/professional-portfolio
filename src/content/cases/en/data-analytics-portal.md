---
title: Integrated Data & Analytics Platform
summary: Corporate portal that centralizes, processes and serves accounting and financial data for analysis — owned both as Product Owner and as lead of its data layer.
order: 1
kind: corporate
categories: [Data Engineering, Project Leadership, Cloud]
stack: [SQL, Python, BigQuery, Google Cloud Platform, PostgreSQL, REST APIs, Power BI, Git]
role: Product Owner and developer of the database and analytics layer
context: Independent audit firm
period: 2023 – 2026
diagram:
  title: Platform data flow
  stages:
    - label: Sources
      items: [ERPs, Accounting files (ECD/ECF), External APIs]
    - label: Ingestion
      items: [Python, REST APIs, Automated loads]
    - label: Storage
      items: [PostgreSQL, BigQuery]
    - label: Transformation
      items: [SQL, ETL/ELT, Dimensional modeling]
    - label: Consumption
      items: [Portal, Power BI, KPIs]
---

## Overview

The Data & Analytics Portal is the corporate platform that brings together accounting and financial information from different sources, standardizes how it is processed and makes it available for analysis. I held two complementary roles: **Product Owner**, driving requirements, priorities and the feature roadmap, and **developer responsible for the database and analytics layer**.

## Business context

Audit firms work with accounting data from many organizations, produced by different systems and formats. The quality of the analysis depends on data that is consistent, available when needed and structured so business teams can use it without rework.

## Problem

Processing this information required significant effort to bring heterogeneous sources together, standardize structures and make sure the figures used in analyses were consistent with each other.

## Objectives

- Centralize ingestion from multiple sources.
- Standardize transformation and modeling for analytical use.
- Deliver reliable datasets and KPIs to business teams.
- Evolve the product incrementally, prioritizing what creates the most value.

## My responsibilities

- **Product:** gathering requirements with business users, setting priorities and driving the feature roadmap.
- **Engineering:** building datasets, SQL queries, ETL/ELT processes, APIs and KPIs with Python, BigQuery, GCP and Power BI.
- **Business–technology bridge:** translating accounting needs into data models.

## Technical scope and architecture

The architecture follows a sources → ingestion → storage → transformation → consumption flow, shown conceptually in the diagram above. Ingestion combines REST API integrations and automated loads; storage uses PostgreSQL and BigQuery; transformation is written in SQL with models shaped around business questions; consumption happens in the portal itself, in Power BI dashboards and in KPIs.

## Key challenges

- Heterogeneous sources and accounting structures.
- Balancing requests from different teams in a single backlog.
- Keeping what the business expects to see consistent with what source data can actually support.

## Technical decisions

- **Model from the business question:** models were designed around the required accounting analyses, not around the structure of the sources.
- **Source kept apart from consumption:** raw source data and analysis-ready data live in different stages of the ETL/ELT pipeline, making reprocessing and verification easier.
- **SQL as the core transformation language**, with Python for ingestion and automation.

## Management and leadership

As Product Owner I ran the requirements, prioritization and delivery tracking cycle, aligning expectations between business and technology. Holding both product and engineering roles made it possible to set scope with a clear view of each feature’s technical cost.

## Implementation strategy

Incremental delivery: features shipped in cycles, validated with business users and adjusted before broad release.

## Quality and governance

- Consistency checks in transformation stages.
- Acceptance of deliveries with business users.
- Data segregation by company (detailed in the multi-company integration case study).

## Results

- **Qualitative:** contributed to more consistent, available and efficient handling of accounting and analytical information, supporting controls and analysis through data and automation.
- **Quantitative:** not published — environment volumes and metrics are confidential.

## Lessons learned

Working as both PO and engineer showed that the biggest lever in a data product is requirement clarity: a model defined from the business question saves more rework than any later optimization.
