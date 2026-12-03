# Requisitos do produto — Portfólio V1.0

## Objetivo

Portfólio profissional permanente que posicione o autor como profissional sênior na combinação de três pilares:
engenharia e arquitetura de dados; gestão de projetos e liderança; negócios, finanças e controladoria.
Primeiro uso: candidatura a Líder de Projetos de Dados (exige URL de portfólio).

## Público

Recrutadores, gestores de dados e líderes técnicos. Leitura rápida na home; profundidade nos estudos de caso.

## Arquitetura de informação

| Área | Implementação |
|---|---|
| Home | Hero (nome, headline, mensagem, CTAs), trajetória, três pilares |
| Sobre mim | Seção `#about` |
| Projetos | Seção `#projects`: 6 cards com filtros por categoria; página por estudo de caso |
| Liderança e gestão | Seção `#leadership`: 8 competências, cada uma com evidência da trajetória |
| Stack | Seção `#stack`: 9 domínios, sem barras ou percentuais |
| Experiência | Seção `#experience`: timeline + projetos independentes |
| Formação | Seção `#education`: MBA, pós, graduação, idiomas |
| Contato | Seção `#contact`: e-mail, GitHub, currículo (LinkedIn quando a URL for confirmada) |
| Currículo | `/curriculo/` e `/en/resume/`, em HTML pronto para impressão (sem telefone ou endereço) |
| 404 | Página bilíngue |

## Requisitos funcionais

- RF01 Versões completas PT-BR (padrão, raiz) e EN (`/en/`), com seletor que mantém a página equivalente.
- RF02 Estudos de caso com estrutura padronizada (17 tópicos, conforme disponibilidade de informação).
- RF03 Filtro de projetos por categoria (Data Engineering, Business Intelligence, Cloud, Automation,
  Data Governance, Project Leadership).
- RF04 Diagrama conceitual em todo estudo de caso; demonstração de DRE com dados fictícios rotulada.
- RF05 Laboratório técnico identificado como tal, com etapas não implementadas apenas no roadmap.
- RF06 Menu mobile acessível.

## Requisitos não funcionais

- Site estático, sem backend, sem banco de dados, sem serviços pagos.
- WCAG 2.2 AA; navegação por teclado; `prefers-reduced-motion`.
- Responsivo de 360 px a 1920 px sem overflow horizontal.
- Lighthouse alvo: Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95.
- SEO: title/description por página, Open Graph, hreflang, sitemap, robots, JSON-LD (Person, Article).

## Regras de conteúdo

- Nenhum número, certificação, cargo ou resultado não comprovado.
- Resultados classificados em qualitativos, quantitativos (não publicados quando confidenciais), demonstrações
  ilustrativas e projetos em desenvolvimento.
- Projetos corporativos anonimizados: sem clientes, volumes, código, URLs internas ou detalhes de segurança.

## Fora do escopo da V1.0

Foto, download de PDF do currículo e link do LinkedIn (pendentes de autorização/confirmação), formulário de
contato, blog, analytics. Ver [ROADMAP.md](ROADMAP.md).
