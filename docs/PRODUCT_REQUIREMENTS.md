# Requisitos do produto

## Objetivo

Portfólio profissional que apresente trajetória, competências, liderança e estudos de caso na combinação de três
pilares: engenharia e arquitetura de dados; liderança técnica e gestão de projetos; negócios, finanças e controladoria.

## Público

Recrutadores, gestores de dados e líderes técnicos. Leitura rápida na home; profundidade nos estudos de caso;
currículo disponível em HTML e PDF.

## Arquitetura de informação

| Área | Implementação |
|---|---|
| Home | Hero (nome, cargo, headline, mensagem, foto, CTAs), trajetória, três pilares |
| Sobre mim | Seção `#about` |
| Projetos | Seção `#projects`: 5 cards com filtros por categoria; uma página por estudo de caso |
| Liderança e gestão | Seção `#leadership`: 8 competências, cada uma com evidência da trajetória |
| Stack | Seção `#stack`: 9 domínios, sem barras ou percentuais |
| Experiência | Seção `#experience`: timeline e projetos independentes |
| Formação | Seção `#education`: MBA, pós-graduação, graduação e idiomas |
| Contato | Seção `#contact`: e-mail, LinkedIn (quando configurado), GitHub, currículo |
| Currículo | `/curriculo/` e `/en/resume/` em HTML, com download do PDF correspondente |
| 404 | Página bilíngue |

## Requisitos funcionais

- RF01 Versões completas PT-BR (padrão, na raiz) e EN (`/en/`), com seletor que mantém a página equivalente.
- RF02 Estudos de caso com estrutura padronizada (contexto, problema, objetivos, responsabilidade, arquitetura,
  desafios, decisões, gestão, qualidade, resultados e aprendizados), conforme a informação disponível.
- RF03 Filtro de projetos por categoria (Data Engineering, Business Intelligence, Cloud, Automation,
  Data Governance, Project Leadership).
- RF04 Diagrama conceitual em todo estudo de caso; demonstração de DRE com dados fictícios, rotulada como tal.
- RF05 Menu mobile acessível.
- RF06 Download do currículo em PDF nos dois idiomas, sem dados pessoais desnecessários.
- RF07 Foto profissional otimizada (WebP, sem metadados) no cabeçalho, no hero e no currículo.

## Requisitos não funcionais

- Site estático, sem backend, sem banco de dados, sem serviços pagos.
- WCAG 2.2 AA; navegação por teclado; respeito a `prefers-reduced-motion`.
- Responsivo de 360 px a 1920 px, sem overflow horizontal.
- Metas de Lighthouse: Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95.
- SEO: title/description por página, Open Graph, hreflang, sitemap, robots, JSON-LD (Person, Article).

## Regras de conteúdo

- Nenhum número, certificação, cargo ou resultado sem comprovação.
- Resultados classificados em qualitativos, quantitativos (não publicados quando confidenciais) e demonstrações
  ilustrativas.
- Projetos corporativos anonimizados: sem clientes, volumes, código, URLs internas ou detalhes de segurança.
- Afirmações de segurança descrevem requisitos e controles, sem garantias absolutas.
