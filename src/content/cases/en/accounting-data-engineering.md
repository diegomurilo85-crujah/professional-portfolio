---
title: Accounting & Financial Data Engineering
summary: ERP extraction with complex SQL, duplicate handling and analytical modeling of ECD and ECF bookkeeping files — structuring accounting and tax data for BigQuery and Power BI.
order: 2
kind: corporate
categories: [Data Engineering, Business Intelligence]
stack: [SQL, Oracle, TOTVS Protheus, BigQuery, Python, Dimensional modeling, Power BI]
role: Data engineering and modeling
context: Independent audit firm
period: 2023 – 2026
diagram:
  title: Accounting data pipeline
  stages:
    - label: Sources
      items: [Oracle / TOTVS Protheus ERP, ECD and ECF bookkeeping files]
    - label: Extraction
      items: [Complex SQL, Optimized queries]
    - label: Processing
      items: [Deduplication, Standardization, Validation]
    - label: Analytical model
      items: [Balance and journal-entry facts, Account, company and period dimensions]
    - label: Delivery
      items: [BigQuery, Power BI]
---

## Overview

A body of data engineering work focused on accounting and tax information: extracting ERP data, handling inconsistencies and modeling the Brazilian digital bookkeeping files **ECD** (digital accounting records) and **ECF** (digital tax accounting records) for analysis.

## Business context

Accounting data follows its own rules: chart of accounts, balance nature, accrual periods and tax obligations. Analyzing it safely takes more than extracting tables — the data model must reflect how accounting is actually organized.

## Problem

- ERP data spread across complex structures, with heavy queries and duplicate records.
- ECD and ECF files designed for regulatory compliance, not for analysis.

## Objectives

- Extract ERP data reliably and efficiently.
- Remove duplicates and standardize structures.
- Model ECD and ECF into analysis-ready datasets.

## My responsibilities

- Writing complex SQL to extract, integrate and transform ERP data (Oracle / TOTVS Protheus).
- Query optimization and duplicate handling.
- Contributing to ECD and ECF data modeling and building Power BI visualizations.

## Architecture and data flow

The diagram above summarizes the conceptual flow: ERP and bookkeeping data are extracted with SQL, processed (deduplication, standardization and validation) and loaded into an analytical model with balance and journal-entry facts and account, company and period dimensions, served through BigQuery and Power BI.

## Key challenges

- **Performance:** queries over large ERP structures require care with filters, joins and grain.
- **Duplicates:** repeated records distort balances; handling must be deterministic and auditable.
- **Accounting semantics:** the model must respect the chart-of-accounts hierarchy and balance nature.

## Technical decisions

- Explicit grain definition before building each analytical table.
- Deduplication rules based on business keys, not just identical rows.
- Dimensional modeling to separate measures (balances, movements) from context (account, company, period).

## Quality and governance

- Balance and total reconciliation between source and target.
- Duplicate handling documented as a business rule.
- Shared datasets reused across analyses, avoiding parallel versions of the numbers.

## Results

- **Qualitative:** structured analytical datasets for accounting and tax data, with optimized queries and duplicates resolved.
- **Quantitative:** not published — volumes and processing times are confidential.

## Lessons learned

In accounting data, domain knowledge is a technical requirement: understanding reconciliation and balance nature prevents modeling errors that no generic test would catch.
