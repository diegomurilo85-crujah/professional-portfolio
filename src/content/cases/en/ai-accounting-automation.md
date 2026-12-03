---
title: Tax & Accounting Automation and Applied AI
summary: From tax process automation at ROIT — cross-checking tax documents against EFD-Contribuições and EFD-ICMS/IPI filings, tax reconciliations and PIS, COFINS and ICMS rules — to AI-assisted accounting validations at Planning.
order: 3
categories: [Automation, Project Leadership, Data Engineering]
stack: [Rule engines, Artificial intelligence, LLMs, SQL, Python, REST APIs]
role: Tax automation project management (ROIT); AI automation development (Planning)
context: Accounting and tax consulting; independent audit
period: ROIT (until Feb 2023) · Planning (2023 – 2026)
diagram:
  title: Tax automation flow
  stages:
    - label: Tax documents
      items: [Electronic tax documents, Accounting records]
    - label: Statutory filings
      items: [EFD-Contribuições, EFD-ICMS/IPI]
    - label: Cross-check
      items: [Documents × filings, Discrepancies flagged]
    - label: Rule engine
      items: [PIS, COFINS and ICMS rules, Tax reconciliations]
    - label: AI classification
      items: [Classification and prioritization, Specialist review]
---

## Overview

Automation applied to tax and accounting processes at two distinct points in my career:

- **ROIT (accounting and tax consulting):** tax automation projects — cross-checking tax documents against statutory filings, automated tax reconciliations, tax rule engines and Artificial Intelligence to classify and prioritize information — led as technology project manager.
- **Planning (independent audit):** AI-assisted automation of accounting validations, including validation of mappings between charts of accounts, and LLM-based agents integrated with tools and data sources.

## Business context

Brazilian companies must keep issued and received tax documents, the accounting records and the statutory digital filings consistent — such as **EFD-Contribuições** (PIS and COFINS) and **EFD-ICMS/IPI**. Discrepancies between these sources create rework and tax risk, and consume specialists’ time in manual checks.

## Problem

- Manual cross-checks between tax documents and statutory filings.
- PIS, COFINS and ICMS rules applied case by case, depending on each analyst’s experience.
- High volumes of items to review, with no uniform prioritization criteria.

## Objectives

- Automate cross-checks between tax documents and statutory filings.
- Formalize tax rules in a verifiable rule engine.
- Automate recurring tax and accounting reconciliations.
- Use AI to classify and prioritize what needs human analysis.

## My responsibilities

- **ROIT — technology project management:** led innovation and accounting and tax automation projects; gathered requirements with tax and accounting teams; prioritized and tracked deliveries.
- **Planning — development:** AI-assisted accounting validation automation and LLM-based agents.

## Architecture and flow

The diagram above shows the conceptual flow of the tax projects: tax documents and records are matched against statutory filings; discrepancies go through a tax rule engine (PIS, COFINS and ICMS) and automated reconciliations; AI classifies and prioritizes items, and specialists review whatever requires judgment.

At Planning, the same principle — **explicit rules first, AI as support, specialist decides** — was applied to accounting validations, such as checking mappings between charts of accounts.

## Key challenges

- Turning tax legislation and tacit expertise into verifiable rules.
- Handling company-specific cases without piling up ad hoc rules.
- Deciding where AI adds value (classification, prioritization, suggestions) and where fixed rules are safer.
- Keeping suggestions explainable for the people who approve them.

## Technical decisions

- **Rules first, AI second:** anything that can be checked deterministically does not depend on an AI model.
- **AI to classify and prioritize**, focusing human effort on the most relevant cases.
- **Specialists make the final call** on items involving tax or accounting interpretation.

## Management and leadership

As project manager at ROIT, I started from the process: understanding tax and accounting routines with business users, identifying what was recurring and well defined, prioritizing the highest-impact automations and tracking deliveries until teams were using them. An accounting background combined with technology management made it possible to discuss tax rules and technical solutions in the same vocabulary.

## Quality and governance

- Automatic detection kept separate from human approval.
- Documented, traceable rules.
- No client or taxpayer data is shown in this case study.

## Results

- **Qualitative:** more structured accounting and tax processes, automation of checks that previously relied entirely on manual review, and closer integration between technology and business teams.
- **Quantitative:** not published — impact metrics not validated for disclosure.

## Lessons learned

Tax automation works when tax knowledge becomes an explicit rule before it becomes code. AI delivers the most when it prioritizes and classifies within clear limits, not when it replaces expert judgment.
