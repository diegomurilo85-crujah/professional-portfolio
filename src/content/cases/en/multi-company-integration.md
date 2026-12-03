---
title: Multi-Company Integration, Governance & Data Security
summary: Automated REST API ingestion for multiple companies, stored in PostgreSQL and BigQuery, with load integrity controls and data segregation by company.
order: 5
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
      items: [Python, REST APIs]
    - label: Integrity control
      items: [Load validation, Company identifier on every record]
    - label: Storage
      items: [PostgreSQL, BigQuery]
    - label: Segregated consumption
      items: [Data filtered by company]
---

## Overview

Automated REST API ingestion pipelines that process data from **multiple companies** in a shared structure, storing it in PostgreSQL and BigQuery with **load integrity controls** and **data segregation** by company.

## Business context

When a data platform serves many companies, integration and governance go hand in hand: data collection from different systems must be automated while keeping each company’s information separate and consistent.

## Problem

- Collecting data from multiple sources with different formats and availability.
- Serving more companies without multiplying manual processes.
- Keeping data from different companies separate.

## Objectives

- Automate ingestion through REST APIs.
- Process many companies with a single solution.
- Control load integrity and segregate data by company.

## My responsibilities

Building the automated ingestion, the multi-company processing and the integrity and data segregation controls, with PostgreSQL and BigQuery storage.

## Architecture and flow

Each run collects data from each company’s sources, validates the load, tags every record with its company and stores data in a segregated way. Consumption is filtered by that identifier. The diagram above shows the flow in a simplified, conceptual form.

## Requirements, controls and limits of this description

| Aspect | Description |
|---|---|
| **Architecture requirements** | Data segregation by company and load integrity defined as requirements from the design of the pipelines. |
| **Implemented controls** | Automated REST API ingestion; multi-company processing; load integrity controls; data segregation by company in storage and consumption. |
| **What this case study does not claim** | Absolute security guarantees, certifications or security audit results. Configurations, credentials and details of the real environment are not described. |

## Key challenges

- Handling source failures and downtime without unnoticed partial loads.
- Serving companies with different specifics without building one process per client.
- Keeping the company identifier consistent from ingestion to consumption.

## Technical decisions

- **Company identifier as a mandatory part of the data**, from ingestion onwards.
- **Processing parameterized by company**, instead of one isolated process per client.
- **Load validation** as an explicit pipeline step before data is used in analysis.

## Management and governance

Segregation and integrity were treated as product requirements, discussed alongside functional requirements rather than added later. This links data engineering and risk management: the pipeline design already answers who can access which data and how an inconsistent load is detected.

## Results

- **Qualitative:** automated ingestion for multiple companies, with integrity controls and data segregation built into the solution.
- **Quantitative:** not published — company counts and volumes are confidential.

## Lessons learned

In multi-company environments, governance is an architecture decision. Defining the company identifier and load validation in the very first design is simpler and more reliable than adding them later.
