---
title: Multi-Company Integration, Governance & Data Security
summary: Automated REST API ingestion for multiple companies, stored in PostgreSQL and BigQuery, with load integrity controls and data segregation between companies.
order: 5
kind: corporate
categories: [Data Governance, Data Engineering, Automation]
stack: [Python, REST APIs, PostgreSQL, Supabase, BigQuery, SQL]
role: Design and development of the integration pipelines
context: Independent audit firm
period: 2023 – 2026
diagram:
  title: Multi-company ingestion with segregation
  stages:
    - label: Source systems
      items: [ERPs and APIs per company]
    - label: Automated ingestion
      items: [Python, REST APIs, Scheduling]
    - label: Integrity control
      items: [Load validation, Company identifier on every record]
    - label: Segregated storage
      items: [PostgreSQL, BigQuery]
    - label: Controlled access
      items: [Each company sees only its own data]
---

## Overview

Automated REST API ingestion pipelines that process data from **multiple companies** in a shared structure, storing it in PostgreSQL and BigQuery with **load integrity controls** and **data segregation** between companies.

## Business context

When a platform serves many companies, integration and security go hand in hand: data collection from different systems must be automated while guaranteeing that one company’s information never mixes with another’s.

## Problem

- Collecting data from multiple sources with different formats and availability.
- Scaling the number of companies without multiplying manual processes.
- Strict isolation between different companies’ data.

## Objectives

- Automate ingestion through REST APIs.
- Process many companies with the same pipeline.
- Guarantee load integrity and data segregation.

## My responsibilities

Building the automated ingestion, the multi-company processing and the integrity and segregation controls, as well as PostgreSQL and BigQuery storage.

## Architecture and flow

Each run collects data from each company’s sources, validates the load, tags every record with its company and writes to segregated structures. Data access follows that identifier: each company sees only its own data. The diagram above shows the flow in a simplified, conceptual form.

## Key challenges

- Handling source failures and downtime without silent partial loads.
- Keeping a single generic pipeline for companies with different specifics.
- Enforcing isolation across every layer — ingestion, storage and consumption.

## Technical decisions

- **Company identifier as a mandatory part of the data**, from ingestion to consumption.
- **Pipeline parameterized by company**, instead of one process per client.
- **Validate before write**, so inconsistent loads never reach analysis.

## Management, risk and rollout

- Risks treated as requirements: data isolation and integrity were acceptance criteria, not afterthoughts.
- Integrations went through acceptance testing before release to business users.
- Companies onboarded gradually, validating pipeline behavior at each step.

## Quality and governance

- Load integrity controls.
- Data segregation by company.
- This case study does not describe configurations, credentials or security details of the real environment.

## Results

- **Qualitative:** automated, scalable ingestion for multiple companies, with integrity and data segregation built into the solution.
- **Quantitative:** not published — company counts and volumes are confidential.

## Lessons learned

In multi-company environments, security is an architecture decision. Designing data isolation into the pipeline from day one is simpler and safer than adding it later.
