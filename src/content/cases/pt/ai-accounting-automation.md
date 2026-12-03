---
title: Automação Tributária, Contábil e Inteligência Artificial
summary: Da automação de processos tributários na ROIT — cruzamento de documentos fiscais com EFD-Contribuições e EFD-ICMS/IPI, conciliações fiscais e regras de PIS, COFINS e ICMS — às validações contábeis assistidas por IA na Planning.
order: 3
categories: [Automation, Project Leadership, Data Engineering]
stack: [Motores de regras, Inteligência Artificial, LLMs, SQL, Python, APIs REST]
role: Gestão de projetos de automação tributária (ROIT); desenvolvimento de automações com IA (Planning)
context: Consultoria contábil e tributária; auditoria independente
period: ROIT (até fev/2023) · Planning (2023 – 2026)
diagram:
  title: Fluxo de automação tributária
  stages:
    - label: Documentos fiscais
      items: [Documentos fiscais eletrônicos, Escriturações e registros contábeis]
    - label: Obrigações acessórias
      items: [EFD-Contribuições, EFD-ICMS/IPI]
    - label: Cruzamento
      items: [Documentos × obrigações, Divergências identificadas]
    - label: Motor de regras
      items: [Regras de PIS, COFINS e ICMS, Conciliações fiscais]
    - label: Classificação com IA
      items: [Classificação e priorização, Análise do especialista]
---

## Visão geral

Automação aplicada a processos tributários e contábeis em dois momentos distintos da carreira:

- **ROIT (consultoria contábil e tributária):** projetos de automação tributária — cruzamento de documentos fiscais com obrigações acessórias, conciliações fiscais automatizadas, motores de regras tributárias e uso de Inteligência Artificial para classificar e priorizar informações —, conduzidos no papel de gestor de projetos de tecnologia.
- **Planning (auditoria independente):** automação de validações contábeis com apoio de IA, incluindo a validação de mapeamentos de-para entre planos de contas, e agentes baseados em LLMs integrados a ferramentas e fontes de dados.

## Contexto de negócio

Empresas precisam manter consistência entre os documentos fiscais emitidos e recebidos, a contabilidade e as obrigações acessórias entregues ao fisco — como a **EFD-Contribuições** (PIS e COFINS) e a **EFD-ICMS/IPI**. Divergências entre essas fontes geram retrabalho, risco fiscal e consomem o tempo de especialistas em conferências manuais.

## Problema

- Conferências entre documentos fiscais e obrigações acessórias feitas manualmente.
- Regras tributárias de PIS, COFINS e ICMS aplicadas caso a caso, dependentes da experiência de cada analista.
- Grande volume de itens a revisar, sem critério uniforme de prioridade.

## Objetivos

- Automatizar o cruzamento entre documentos fiscais e obrigações acessórias.
- Formalizar regras tributárias em um motor de regras verificável.
- Automatizar conciliações fiscais e contábeis recorrentes.
- Usar IA para classificar e priorizar o que precisa de análise humana.

## Minha responsabilidade

- **ROIT — gestão de projetos de tecnologia:** condução de projetos de inovação e automação de processos contábeis e tributários; levantamento de requisitos junto às áreas fiscal e contábil; priorização e acompanhamento das entregas.
- **Planning — desenvolvimento:** automações de validações contábeis com apoio de IA e agentes baseados em LLMs.

## Arquitetura e fluxo

O diagrama acima representa, de forma conceitual, o fluxo dos projetos tributários: documentos fiscais e escriturações são confrontados com as obrigações acessórias; as divergências passam por um motor de regras tributárias (PIS, COFINS e ICMS) e por conciliações automatizadas; a IA classifica e prioriza os itens, e o especialista analisa o que exige julgamento.

Na Planning, a mesma lógica — **regras explícitas primeiro, IA como apoio, decisão do especialista** — foi aplicada às validações contábeis, como a verificação de mapeamentos entre planos de contas.

## Principais desafios

- Traduzir legislação e conhecimento tributário tácito em regras verificáveis.
- Lidar com particularidades de cada empresa sem multiplicar regras ad hoc.
- Definir onde a IA agrega valor (classificação, priorização, sugestão) e onde regras fixas são mais seguras.
- Manter as sugestões explicáveis para quem precisa aprová-las.

## Decisões técnicas

- **Regras primeiro, IA depois:** o que pode ser verificado de forma determinística não depende de modelo de IA.
- **IA para classificar e priorizar**, concentrando o esforço humano nos casos de maior relevância.
- **Decisão final do especialista** em itens que envolvem interpretação tributária ou contábil.

## Gestão e liderança

Como gestor de projetos na ROIT, a condução começou pelo processo: entender a rotina fiscal e contábil com as áreas usuárias, identificar o que era recorrente e bem definido, priorizar as automações de maior impacto e acompanhar as entregas até o uso pelas equipes. A combinação de formação contábil e gestão de tecnologia permitiu discutir regra tributária e solução técnica com o mesmo vocabulário.

## Qualidade e governança

- Separação entre identificação automática e aprovação humana.
- Regras documentadas e rastreáveis.
- Nenhum dado de cliente ou contribuinte é exibido neste estudo de caso.

## Resultados

- **Qualitativos:** processos contábeis e tributários mais estruturados, automação de conferências que antes dependiam integralmente de revisão manual e maior integração entre tecnologia e áreas de negócio.
- **Quantitativos:** não publicados — indicadores de ganho não validados para divulgação.

## Aprendizados

Automação tributária funciona quando o conhecimento fiscal vira regra explícita antes de virar código. A IA rende mais quando prioriza e classifica dentro de limites claros, e não quando substitui o julgamento do especialista.
