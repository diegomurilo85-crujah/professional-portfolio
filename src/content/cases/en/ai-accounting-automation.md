---
title: Accounting Automation & Applied AI
summary: AI-assisted automation of accounting validations — including chart-of-accounts mapping checks — and LLM-based agents for repetitive tasks, grounded in years of hands-on accounting experience.
order: 3
kind: corporate
categories: [Automation, Data Engineering, Project Leadership]
stack: [Python, SQL, LLMs, AI agents, REST APIs, BigQuery]
role: Automation design and development; automation project management (ROIT)
context: Independent audit and accounting consulting
period: 2022 – 2026
diagram:
  title: AI-assisted validation flow
  stages:
    - label: Accounting data
      items: [Charts of accounts, Account mappings, Financial statements]
    - label: Rules
      items: [SQL and Python checks, Structure cross-checks]
    - label: AI assistance
      items: [LLM agent, Suggested fixes]
    - label: Review
      items: [Specialist analysis, Approval]
    - label: Outcome
      items: [Validated dataset, Traceable open items]
---

## Overview

Automation initiatives applied to accounting processes at two points in my career: at **ROIT**, as manager of innovation and accounting process automation projects; at **Planning**, building AI-assisted automation of accounting validations and LLM-based agents integrated with tools and data sources.

## Business context

Accounting processes involve repetitive checks: confirming structures are correctly related, that mappings between charts of accounts are consistent and that statements reflect source data. These tasks require expertise but consume specialists’ time.

## Problem

Manual validation is slow, depends on each analyst’s experience and makes it hard to keep a uniform standard as the number of companies analyzed grows.

## Objectives

- Automate recurring checks with explicit rules.
- Use AI to suggest fixes and speed up analysis without taking the decision away from specialists.
- Reduce repetitive work in operational and analytical processes.

## My responsibilities

- **ROIT:** led innovation and accounting automation projects, gathering requirements with business teams.
- **Planning:** built automation for accounting validations — including validation of mappings between charts of accounts — and LLM-based AI agents.

## Architecture and flow

The conceptual flow combines **deterministic rules** (SQL and Python) with **AI assistance**: rules flag inconsistencies, the agent suggests fixes based on accounting context, and the specialist reviews and approves. The outcome is a validated dataset with traceable open items.

## Key challenges

- Turning tacit accounting knowledge into verifiable rules.
- Deciding where AI adds value and where fixed rules are safer.
- Keeping suggestions explainable for the people who approve them.

## Technical decisions

- **Rules first, AI second:** anything that can be checked deterministically does not depend on a language model.
- **AI as decision support:** suggestions are reviewed by specialists before any change.
- **Integration with data sources and tools**, so the agent works with the real context of each analysis.

## Management and leadership

Managing projects at ROIT — gathering requirements, prioritizing initiatives and bringing technology and accounting teams together — shaped how I run automation work: start from the process, understand the manual effort and automate what is recurring and well defined.

## Quality and governance

- Automatic detection kept separate from human approval.
- Open items logged for follow-up.
- No client data is shown in this case study.

## Results

- **Qualitative:** more structured accounting processes and automation of checks that previously relied entirely on manual review.
- **Quantitative:** not published in this version — impact metrics are pending validation.

## Lessons learned

AI applied to accounting works best when surrounded by clear rules and expert review. The real gain comes from combining accounting domain knowledge, data engineering and careful use of LLMs.
