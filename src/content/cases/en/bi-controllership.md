---
title: Business Intelligence & Corporate Controlling
summary: Power BI dashboards and semantic models for accounting, tax and management analysis — combining DAX and dimensional modeling with a controller’s reading of P&L, balance sheet and financial KPIs.
order: 4
kind: corporate
categories: [Business Intelligence, Project Leadership]
stack: [Power BI, DAX, SQL, Dimensional modeling, BigQuery]
role: BI development and BI project leadership
context: Accounting consulting and independent audit; MBA practical projects
period: 2022 – 2026
demo: dre
diagram:
  title: From ledger to KPI
  stages:
    - label: Accounting data
      items: [Balances and entries, Chart of accounts, Profit centers]
    - label: Semantic model
      items: [Star schema, Calendar dimension, Account hierarchy]
    - label: DAX measures
      items: [Management P&L, Margins, Period variances]
    - label: Visualization
      items: [Executive dashboards, Drill-down analysis]
    - label: Decision
      items: [Controlling, Management, Audit]
---

## Overview

Business Intelligence solutions applied to controlling and accounting: semantic models, DAX measures and dashboards that turn accounting data into management information. This experience comes from leading BI projects at ROIT, building ECD/ECF visualizations and KPIs at Planning, and hands-on projects in my MBA in BI & Analytics.

## Business context

Managers and auditors need to read results quickly — P&L, balance sheet, cash flow, margins and variances — and drill down when something looks off. A good financial dashboard requires two skills: modeling technique and an understanding of controlling.

## Problem

Traditional accounting reports are static and hard to navigate. Without a well-defined semantic model, every analysis recalculates numbers differently, and trust in the KPI erodes.

## Objectives

- Build single, reusable semantic models.
- Standardize financial measures in DAX.
- Deliver executive dashboards with a clear path to detail.

## My responsibilities

- **ROIT:** led Business Intelligence projects and built management dashboards for business teams.
- **Planning:** implemented Power BI visualizations for accounting and tax data (ECD/ECF) and developed KPIs.
- **MBA:** projects covering SQL data exploration, star-schema modeling in Power BI, a role-playing date dimension and a DAX measure dictionary.

## Architecture and flow

Accounting data is organized in a star schema with a calendar dimension and the chart-of-accounts hierarchy. DAX measures implement management P&L logic, margins and variances, consumed by executive dashboards and drill-down analysis.

## Key challenges

- Representing the chart-of-accounts hierarchy and the correct sign of revenue and expenses.
- Making dashboard totals tie back to source financial statements.
- Balancing the executive view with the detail auditors need.

## Technical decisions

- **Star schema** instead of flat tables, for consistent measures across any slice.
- **Centralized DAX measures**, documented in a dictionary, avoiding duplicated logic in visuals.
- **Dedicated calendar dimension**, supporting multiple dates per fact.

## Quality and governance

- Model totals reconciled against accounting statements.
- Measure dictionary as living model documentation.
- Public demos always use fictitious data.

## Results

- **Qualitative:** analytical solutions delivered to business teams and stronger integration between technology and controlling.
- **Quantitative:** not published — dashboard and user counts not validated for disclosure.
- **Demo:** the dashboard above is illustrative, built with fictitious data, to show the management P&L approach.

## Lessons learned

A controlling background changes how BI is built: the dashboard stops being a set of charts and becomes a structured reading of the company’s results.
