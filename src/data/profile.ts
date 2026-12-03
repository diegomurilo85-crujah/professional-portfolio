import type { T } from '../i18n';

/** All profile facts are validated against the discovery inventory. Do not add unverified claims. */

export const pillars: { title: T; text: T }[] = [
  {
    title: { pt: 'Engenharia e arquitetura de dados', en: 'Data engineering and architecture' },
    text: {
      pt: 'Pipelines ETL/ELT, integrações via APIs REST, modelagem dimensional e ambientes analíticos com SQL, Python, BigQuery e PostgreSQL.',
      en: 'ETL/ELT pipelines, REST API integrations, dimensional modeling and analytical environments with SQL, Python, BigQuery and PostgreSQL.',
    },
  },
  {
    title: { pt: 'Gestão de projetos e liderança', en: 'Project management and leadership' },
    text: {
      pt: 'Product Ownership, levantamento de requisitos, priorização, gestão de stakeholders, supervisão de equipe e homologação de entregas.',
      en: 'Product ownership, requirements gathering, prioritization, stakeholder management, team supervision and delivery acceptance.',
    },
  },
  {
    title: { pt: 'Negócios, finanças e controladoria', en: 'Business, finance and controlling' },
    text: {
      pt: 'Formação em Ciências Contábeis, pós-graduação em Controladoria e experiência prática com conciliações, demonstrações financeiras e controles gerenciais.',
      en: 'Accounting degree, graduate degree in Controlling and hands-on experience with reconciliations, financial statements and management controls.',
    },
  },
];

export const about: T[] = [
  {
    pt: 'Comecei minha trajetória em 2017 na contabilidade, executando conciliações e analisando demonstrações financeiras. Em seguida assumi a supervisão de uma equipe contábil e, depois, a gestão de projetos de tecnologia — conduzindo iniciativas de inovação, Business Intelligence e automação de processos contábeis e tributários.',
    en: 'I started my career in 2017 in accounting, performing reconciliations and analyzing financial statements. I then supervised an accounting team and later moved into technology project management, leading innovation, Business Intelligence and accounting and tax process automation initiatives.',
  },
  {
    pt: 'Entre 2023 e 2026, atuei com engenharia e análise de dados em uma empresa de auditoria independente, exercendo responsabilidades de Product Ownership do Portal de Dados e Analytics e de desenvolvimento da camada de dados e analytics: modelagem, pipelines ETL/ELT, APIs, BigQuery, PostgreSQL e Power BI.',
    en: 'From 2023 to 2026, I worked in data engineering and analytics at an independent audit firm, holding Product Ownership of the Data & Analytics Portal and developing its data and analytics layer: modeling, ETL/ELT pipelines, APIs, BigQuery, PostgreSQL and Power BI.',
  },
  {
    pt: 'Essa combinação define meu trabalho: entendo o problema de negócio — contábil, financeiro ou operacional —, desenho a solução de dados que o resolve e conduzo o projeto do requisito à homologação, falando a língua tanto das áreas de negócio quanto do time técnico.',
    en: 'That combination shapes how I work: I understand the business problem — accounting, financial or operational — design the data solution that solves it, and lead the project from requirements to acceptance, speaking the language of both business teams and engineers.',
  },
];

export const milestones: { year: string; label: T }[] = [
  { year: '2017', label: { pt: 'Contabilidade e conciliações', en: 'Accounting and reconciliations' } },
  { year: '2021', label: { pt: 'Supervisão de equipe contábil', en: 'Accounting team supervision' } },
  { year: '2022', label: { pt: 'Gestão de projetos de tecnologia', en: 'Technology project management' } },
  { year: '2023', label: { pt: 'Engenharia de dados e Product Ownership', en: 'Data engineering and product ownership' } },
];

export const leadership: { title: T; text: T; evidence: T }[] = [
  {
    title: { pt: 'Gestão de projetos de tecnologia', en: 'Technology project management' },
    text: { pt: 'Condução de projetos de inovação, BI e automação contábil e tributária: escopo, requisitos e acompanhamento das entregas.', en: 'Leading innovation, BI and accounting and tax automation projects: scope, requirements and delivery tracking.' },
    evidence: { pt: 'Gestor de Projetos de Tecnologia na ROIT (2022–2023).', en: 'Technology Project Manager at ROIT (2022–2023).' },
  },
  {
    title: { pt: 'Product Ownership', en: 'Product ownership' },
    text: { pt: 'Backlog, prioridades e evolução das funcionalidades orientados a valor de negócio.', en: 'Backlog, priorities and feature roadmap driven by business value.' },
    evidence: { pt: 'Product Owner do Portal de Dados e Analytics na Planning (2023–2026).', en: 'Product Owner of the Data & Analytics Portal at Planning (2023–2026).' },
  },
  {
    title: { pt: 'Requisitos e ponte negócio–tecnologia', en: 'Requirements and business–tech bridge' },
    text: { pt: 'Tradução de necessidades contábeis, fiscais e de auditoria em requisitos e modelos de dados.', en: 'Translating accounting, tax and audit needs into requirements and data models.' },
    evidence: { pt: 'Levantamento de requisitos com as áreas de negócio na ROIT e na Planning.', en: 'Requirements gathering with business teams at ROIT and Planning.' },
  },
  {
    title: { pt: 'Liderança de equipes', en: 'Team leadership' },
    text: { pt: 'Supervisão de rotinas, padronização de processos e acompanhamento de resultados da equipe.', en: 'Supervising routines, standardizing processes and tracking team results.' },
    evidence: { pt: 'Supervisor Contábil na ROIT (2021–2022).', en: 'Accounting Supervisor at ROIT (2021–2022).' },
  },
  {
    title: { pt: 'Decisões arquiteturais', en: 'Architecture decisions' },
    text: { pt: 'Escolhas de modelagem, integração e armazenamento na camada de dados, equilibrando valor de negócio e custo técnico.', en: 'Modeling, integration and storage choices in the data layer, balancing business value and technical cost.' },
    evidence: { pt: 'Responsável pela camada de banco de dados e analytics do Portal.', en: 'Owner of the Portal’s database and analytics layer.' },
  },
  {
    title: { pt: 'Gestão de riscos', en: 'Risk management' },
    text: { pt: 'Integridade e segregação de dados definidas como requisitos desde o desenho das integrações.', en: 'Data integrity and segregation defined as requirements from the design of each integration.' },
    evidence: { pt: 'Pipelines multiempresa com controle de integridade e segregação de dados.', en: 'Multi-company pipelines with integrity controls and data segregation.' },
  },
  {
    title: { pt: 'Qualidade e homologação', en: 'Quality and acceptance' },
    text: { pt: 'Validações automatizadas, controles gerenciais e validação das entregas com as áreas usuárias.', en: 'Automated validations, management controls and validation of deliveries with business users.' },
    evidence: { pt: 'Controles gerenciais na ROIT; validações contábeis automatizadas na Planning.', en: 'Management controls at ROIT; automated accounting validations at Planning.' },
  },
  {
    title: { pt: 'Visão de negócio e decisão', en: 'Business view and decisions' },
    text: { pt: 'Decisões baseadas em dados, combinando visão técnica, contábil, fiscal e financeira.', en: 'Data-driven decisions combining technical, accounting, tax and financial perspectives.' },
    evidence: { pt: 'Pós-graduação em Controladoria (UFPR) e trajetória em contabilidade.', en: 'Graduate degree in Controlling (UFPR) and an accounting background.' },
  },
];

export const stack: { domain: T; items: string[] }[] = [
  { domain: { pt: 'Linguagens', en: 'Languages' }, items: ['SQL', 'Python', 'DAX'] },
  { domain: { pt: 'Bancos de dados', en: 'Databases' }, items: ['PostgreSQL', 'Supabase', 'Oracle', 'BigQuery', 'Data Warehouse'] },
  { domain: { pt: 'Cloud Computing', en: 'Cloud computing' }, items: ['Google Cloud Platform', 'BigQuery', 'Cloud Functions', 'Cloud Monitoring'] },
  { domain: { pt: 'Engenharia de Dados', en: 'Data engineering' }, items: ['ETL / ELT', 'Pipelines de dados|Data pipelines', 'Modelagem dimensional|Dimensional modeling', 'Qualidade de dados|Data quality', 'Otimização de consultas|Query optimization'] },
  { domain: { pt: 'Business Intelligence', en: 'Business intelligence' }, items: ['Power BI', 'DAX', 'Modelagem semântica|Semantic modeling', 'Dashboards executivos|Executive dashboards', 'Indicadores financeiros|Financial KPIs'] },
  { domain: { pt: 'Desenvolvimento de Software', en: 'Software development' }, items: ['Git', 'GitHub', 'APIs REST|REST APIs', 'Automação de processos|Process automation', 'IA aplicada / LLMs|Applied AI / LLMs'] },
  { domain: { pt: 'Integrações', en: 'Integrations' }, items: ['APIs REST|REST APIs', 'ERP (TOTVS Protheus)', 'Integração de sistemas|System integration', 'Ingestão multiempresa|Multi-company ingestion'] },
  { domain: { pt: 'Segurança e Governança', en: 'Security and governance' }, items: ['Segregação de dados|Data segregation', 'Controle de acesso|Access control', 'Integridade de dados|Data integrity', 'Governança de dados|Data governance'] },
  { domain: { pt: 'Gestão de Projetos e Negócios', en: 'Project and business management' }, items: ['Product Ownership', 'Requisitos|Requirements', 'Stakeholders', 'Homologação|Acceptance testing', 'Controladoria|Controlling', 'Finanças corporativas|Corporate finance', 'Processos contábeis e tributários|Accounting and tax processes', 'Obrigações acessórias (EFD)|Tax filings (EFD)'] },
];

/** Stack items may carry "pt|en" labels. */
export const label = (item: string, lang: 'pt' | 'en') => {
  const [pt, en] = item.split('|');
  return lang === 'en' && en ? en : pt;
};

export const experience: { company: string; role: T; period: T; points: T[] }[] = [
  {
    company: 'Planning Auditores Independentes',
    role: { pt: 'Analista de Dados', en: 'Data Analyst' },
    period: { pt: 'mar/2023 – nov/2026', en: 'Mar 2023 – Nov 2026' },
    points: [
      { pt: 'Product Owner do Portal de Dados e Analytics: requisitos, prioridades e evolução das funcionalidades.', en: 'Product Owner of the Data & Analytics Portal: requirements, priorities and feature roadmap.' },
      { pt: 'Responsável pela camada de banco de dados e analytics: bases, SQL, ETL/ELT, APIs e indicadores com Python, BigQuery, GCP e Power BI.', en: 'Owner of the database and analytics layer: datasets, SQL, ETL/ELT, APIs and KPIs with Python, BigQuery, GCP and Power BI.' },
      { pt: 'Modelagem de dados para análises de ECD e ECF e automação de validações contábeis com apoio de Inteligência Artificial.', en: 'Data modeling for ECD/ECF (Brazilian digital bookkeeping) analysis and AI-assisted automation of accounting validations.' },
      { pt: 'Ingestão automatizada via APIs REST com processamento multiempresa, PostgreSQL e BigQuery, controle de integridade e segregação de dados.', en: 'Automated REST API ingestion with multi-company processing, PostgreSQL and BigQuery, integrity controls and data segregation.' },
    ],
  },
  {
    company: 'ROIT Consultoria e Contabilidade',
    role: { pt: 'Gestor de Projetos de Tecnologia', en: 'Technology Project Manager' },
    period: { pt: 'jun/2022 – fev/2023', en: 'Jun 2022 – Feb 2023' },
    points: [
      { pt: 'Condução de projetos de inovação, Business Intelligence e automação de processos contábeis.', en: 'Led innovation, Business Intelligence and accounting process automation projects.' },
      { pt: 'Projetos de automação tributária: cruzamento de documentos fiscais com obrigações acessórias (EFD-Contribuições e EFD-ICMS/IPI), conciliações fiscais e regras de PIS, COFINS e ICMS.', en: 'Tax automation projects: cross-checking tax documents against statutory filings (EFD-Contribuições and EFD-ICMS/IPI), tax reconciliations and PIS, COFINS and ICMS rules.' },
      { pt: 'Levantamento de requisitos e desenvolvimento de soluções analíticas para as áreas de negócio.', en: 'Gathered requirements and delivered analytical solutions for business teams.' },
    ],
  },
  {
    company: 'ROIT Consultoria e Contabilidade',
    role: { pt: 'Supervisor Contábil', en: 'Accounting Supervisor' },
    period: { pt: 'out/2021 – mai/2022', en: 'Oct 2021 – May 2022' },
    points: [
      { pt: 'Supervisão de equipe e acompanhamento das rotinas e processos contábeis.', en: 'Supervised the team and oversaw accounting routines and processes.' },
      { pt: 'Padronização de processos e fortalecimento dos controles gerenciais.', en: 'Standardized processes and strengthened management controls.' },
    ],
  },
  {
    company: 'ROIT Consultoria e Contabilidade',
    role: { pt: 'Analista Contábil', en: 'Accounting Analyst' },
    period: { pt: 'abr/2017 – set/2021', en: 'Apr 2017 – Sep 2021' },
    points: [
      { pt: 'Conciliações contábeis e análise de demonstrações financeiras.', en: 'Account reconciliations and financial statement analysis.' },
      { pt: 'Apoio aos controles internos e à gestão das informações contábeis.', en: 'Supported internal controls and accounting information management.' },
    ],
  },
];

export const independent: T = {
  pt: 'Desenvolvimento de aplicações, integração de ERPs, construção de pipelines de dados, arquitetura de soluções, governança, segurança e automação de processos em projetos próprios de tecnologia.',
  en: 'Application development, ERP integration, data pipelines, solution architecture, governance, security and process automation in independent technology projects.',
};

export const education: { degree: T; school: string; period: T }[] = [
  { degree: { pt: 'MBA em Business Intelligence & Analytics', en: 'MBA in Business Intelligence & Analytics' }, school: 'Xperiun', period: { pt: 'jan/2025 – set/2026', en: 'Jan 2025 – Sep 2026' } },
  { degree: { pt: 'Pós-graduação em Controladoria', en: 'Graduate degree (specialization) in Controlling' }, school: 'Universidade Federal do Paraná (UFPR)', period: { pt: 'fev/2022 – mai/2024', en: 'Feb 2022 – May 2024' } },
  { degree: { pt: 'Bacharelado em Ciências Contábeis', en: 'Bachelor’s degree in Accounting' }, school: 'Faculdades da Indústria', period: { pt: 'jun/2016 – jun/2020', en: 'Jun 2016 – Jun 2020' } },
];

export const languages: { name: T; level: T }[] = [
  { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
  { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Avançado', en: 'Advanced' } },
];
