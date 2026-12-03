# Arquitetura

## Visão geral

```
Markdown (estudos de caso) ─┐
TypeScript (perfil, i18n) ──┼─► Astro build ─► dist/ (HTML + CSS, ~zero JS) ─► GitHub Pages (HTTPS/CDN)
Componentes .astro ─────────┘        ▲
                                     └── GitHub Actions: check → build → audit → Playwright → deploy
```

## Decisões (ADR resumido)

| # | Decisão | Motivo | Alternativa descartada |
|---|---|---|---|
| 1 | Astro estático | HTML pronto no build, desempenho máximo, conteúdo em Markdown | SPA React (JS desnecessário) |
| 2 | Tailwind CSS v4 com tokens em `@theme` | Tokens do design system viram utilitários; sem arquivo de config | CSS puro (mais repetição) |
| 3 | i18n por rotas manuais (`/` e `/en/`) com views compartilhadas | URLs semânticas por idioma (`/projetos/` × `/en/projects/`) e controle total do hreflang | Roteamento i18n do Astro (exigiria mesmo segmento de URL) |
| 4 | Mesmo `slug` do caso nos dois idiomas | O seletor de idioma acha a página equivalente sem tabela de mapeamento | Slugs traduzidos |
| 5 | Diagramas em HTML/CSS a partir do frontmatter | Acessíveis (texto real), responsivos (horizontal → vertical), consistentes, sem dependência | Mermaid (JS em runtime, estilo difícil de alinhar) |
| 6 | Demonstração de DRE como componente estático com subtotais calculados | Números fictícios sempre fecham; zero JS | Biblioteca de gráficos |
| 7 | JS só onde há interação: menu mobile e filtros | Desempenho e robustez | Framework de UI |
| 8 | Currículo em HTML como fonte; PDF gerado dele (`scripts/cv-pdf.mjs`) | O PDF publicado não carrega telefone, endereço nem metadados privados; uma única fonte de conteúdo | Publicar o PDF original |
| 9 | Auditoria de confidencialidade como script versionado e etapa do CI | Impede publicar segredo, dado pessoal ou alegação não validada | Revisão manual apenas |
| 10 | Playwright usa o Chrome local; no CI, o Chromium do Playwright | Evita download de navegador no ambiente local | — |
| 11 | Fonte Inter auto-hospedada (`@fontsource-variable`) | Sem requisição a terceiros (privacidade e desempenho) | Google Fonts |

## Rotas

| PT | EN |
|---|---|
| `/` | `/en/` |
| `/projetos/<slug>/` | `/en/projects/<slug>/` |
| `/curriculo/` | `/en/resume/` |
| `/cv/diego-murilo-dos-santos-curriculo.pdf` | `/cv/diego-murilo-dos-santos-resume.pdf` |
| `/404.html` (bilíngue) | — |

`base` = `/professional-portfolio`; todos os links passam por `href()` em `src/i18n.ts`.

## Modelo de conteúdo

`src/content.config.ts` define a coleção `cases` (schema zod): `title`, `summary`, `order`,
`categories`, `stack`, `role`, `context`, `period`, `diagram.stages[]` (`label`, `items`) e `demo?`. Um build com frontmatter inválido falha.

## Sem backend

Nenhum banco, API, formulário ou credencial. Contato por `mailto:`. Hospedagem gratuita no GitHub Pages.
