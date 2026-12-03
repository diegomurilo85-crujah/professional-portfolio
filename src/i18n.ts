export type Lang = 'pt' | 'en';
export type T = Record<Lang, string>;

export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };

/** Prefix a site path with the configured base (GitHub Pages project path). */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : `/${path}`);
}

export const routes = {
  home: { pt: '/', en: '/en/' } as T,
  resume: { pt: '/curriculo/', en: '/en/resume/' } as T,
  case: (slug: string, lang: Lang) => (lang === 'pt' ? `/projetos/${slug}/` : `/en/projects/${slug}/`),
};

export const ui = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: {
      about: 'Sobre', projects: 'Projetos', leadership: 'Liderança', stack: 'Stack',
      experience: 'Experiência', education: 'Formação', contact: 'Contato', resume: 'Currículo',
    },
    menu: 'Menu', closeMenu: 'Fechar menu', switchLang: 'Read in English', langLabel: 'EN',
    headline: 'Data Engineering | Analytics | Project Leadership',
    tagline: 'Transformando dados em soluções estratégicas e resultados de negócio.',
    jobTitle: 'Analista de Dados · Engenharia de Dados, Analytics e Liderança de Projetos',
    heroText:
      'Engenharia de dados, gestão de projetos e conhecimento de controladoria em um só perfil. Desenho pipelines e modelos analíticos, conduzo projetos do requisito à homologação e traduzo problemas contábeis, fiscais e financeiros em soluções de dados.',
    ctaProjects: 'Ver estudos de caso', ctaResume: 'Currículo', ctaContact: 'Contato',
    pillarsTitle: 'Três pilares, uma atuação integrada',
    aboutTitle: 'Sobre mim', projectsTitle: 'Estudos de caso',
    projectsIntro:
      'Projetos corporativos apresentados de forma anonimizada, com arquiteturas conceituais simplificadas. Nenhum dado de cliente, código proprietário ou métrica confidencial é exibido.',
    filterAll: 'Todos', filterLabel: 'Filtrar por categoria', readCase: 'Ler estudo de caso',
    leadershipTitle: 'Liderança e gestão',
    leadershipIntro: 'Como conduzo projetos de dados, do requisito à homologação — com exemplos reais da trajetória.',
    stackTitle: 'Stack tecnológica',
    stackIntro: 'Competências organizadas por domínio. Sem barras ou percentuais arbitrários.',
    experienceTitle: 'Experiência profissional', educationTitle: 'Formação acadêmica',
    languagesTitle: 'Idiomas', independentTitle: 'Projetos independentes de tecnologia',
    contactTitle: 'Contato',
    contactText: 'Aberto a oportunidades em engenharia de dados, analytics e liderança de projetos de dados.',
    email: 'E-mail', github: 'GitHub', linkedin: 'LinkedIn',
    corporate: 'Corporativo · anonimizado',
    role: 'Papel', context: 'Contexto', period: 'Período', stackLabel: 'Stack',
    diagramNote: 'Arquitetura conceitual simplificada e anonimizada.',
    demoNote: 'Demonstração ilustrativa com dados fictícios.',
    backToProjects: '← Todos os estudos de caso', nextCase: 'Próximo estudo de caso',
    confidentiality:
      'Estudo de caso anonimizado. Nomes de clientes, volumes, código-fonte e indicadores confidenciais foram omitidos intencionalmente.',
    resumeTitle: 'Currículo', print: 'Imprimir', downloadCv: 'Baixar currículo (PDF)',
    photoAlt: 'Foto profissional de Diego Murilo dos Santos',
    resumeSummary: 'Resumo', skillsTitle: 'Competências',
    notFoundTitle: 'Página não encontrada', notFoundText: 'O endereço acessado não existe ou foi movido.',
    goHome: 'Voltar para o início',
  },
  en: {
    skip: 'Skip to content',
    nav: {
      about: 'About', projects: 'Projects', leadership: 'Leadership', stack: 'Stack',
      experience: 'Experience', education: 'Education', contact: 'Contact', resume: 'Résumé',
    },
    menu: 'Menu', closeMenu: 'Close menu', switchLang: 'Ler em português', langLabel: 'PT',
    headline: 'Data Engineering | Analytics | Project Leadership',
    tagline: 'Turning data into strategic solutions and business results.',
    jobTitle: 'Data Analyst · Data Engineering, Analytics and Project Leadership',
    heroText:
      'Data engineering, project management and corporate controlling in a single profile. I design pipelines and analytical models, lead projects from requirements to acceptance, and turn accounting, tax and finance problems into data solutions.',
    ctaProjects: 'View case studies', ctaResume: 'Résumé', ctaContact: 'Contact',
    pillarsTitle: 'Three pillars, one integrated practice',
    aboutTitle: 'About me', projectsTitle: 'Case studies',
    projectsIntro:
      'Corporate projects presented in anonymized form, with simplified conceptual architectures. No client data, proprietary code or confidential metrics are shown.',
    filterAll: 'All', filterLabel: 'Filter by category', readCase: 'Read case study',
    leadershipTitle: 'Leadership and management',
    leadershipIntro: 'How I run data projects, from requirements to acceptance — with real examples from my career.',
    stackTitle: 'Technology stack',
    stackIntro: 'Skills grouped by domain. No arbitrary bars or percentages.',
    experienceTitle: 'Professional experience', educationTitle: 'Education',
    languagesTitle: 'Languages', independentTitle: 'Independent technology projects',
    contactTitle: 'Contact',
    contactText: 'Open to opportunities in data engineering, analytics and data project leadership.',
    email: 'Email', github: 'GitHub', linkedin: 'LinkedIn',
    corporate: 'Corporate · anonymized',
    role: 'Role', context: 'Context', period: 'Period', stackLabel: 'Stack',
    diagramNote: 'Simplified, anonymized conceptual architecture.',
    demoNote: 'Illustrative demo with fictitious data.',
    backToProjects: '← All case studies', nextCase: 'Next case study',
    confidentiality:
      'Anonymized case study. Client names, volumes, source code and confidential metrics have been intentionally omitted.',
    resumeTitle: 'Résumé', print: 'Print', downloadCv: 'Download résumé (PDF)',
    photoAlt: 'Professional headshot of Diego Murilo dos Santos',
    resumeSummary: 'Summary', skillsTitle: 'Skills',
    notFoundTitle: 'Page not found', notFoundText: 'The address you requested does not exist or has moved.',
    goHome: 'Back to home',
  },
} as const;
