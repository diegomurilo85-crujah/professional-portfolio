# Portfólio profissional — Diego Murilo dos Santos

**Analista de Dados · Data Engineering | Analytics | Project Leadership**

Site: https://diegomurilo85-crujah.github.io/professional-portfolio/

Portfólio bilíngue (PT-BR / EN) com trajetória, competências, liderança e cinco estudos de caso de engenharia de
dados, BI, automação tributária e contábil, governança e cloud. Projetos corporativos aparecem anonimizados, com arquiteturas
conceituais simplificadas e demonstrações com dados fictícios.

> **EN:** Bilingual (PT-BR / EN) professional portfolio — static site built with Astro, TypeScript and Tailwind CSS,
> tested with Playwright + axe and deployed to GitHub Pages via GitHub Actions.

## Stack

- [Astro](https://astro.build) (site estático) + TypeScript
- Tailwind CSS v4 (tokens em `src/styles/global.css`)
- Content Collections em Markdown para os estudos de caso
- Playwright + axe-core (testes E2E, links, responsividade e WCAG 2.2 AA)
- GitHub Actions + GitHub Pages

## Comandos

| Comando | O que faz |
|---|---|
| `npm ci` | Instala dependências |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run check` | Verificação de tipos e diagnósticos Astro |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run audit` | Varredura de segredos, dados pessoais e alegações não validadas |
| `npm test` | Testes Playwright (sobe `astro preview` automaticamente) |
| `npm run verify` | check + build + audit + testes |
| `npm run og` | Regenera as imagens Open Graph em `public/` |

## Estrutura

```
src/
  content/cases/{pt,en}/<slug>.md   estudos de caso (mesmo slug nos dois idiomas)
  data/profile.ts                    experiência, formação, stack, liderança (PT/EN)
  data/site.ts                       canais de contato públicos
  i18n.ts                            textos de interface e rotas
  views/                             páginas compartilhadas entre idiomas
  pages/                             rotas PT (raiz) e EN (/en/)
scripts/audit.mjs                    auditoria de confidencialidade (também roda no CI)
tests/site.spec.ts                   suíte Playwright
docs/                                documentação técnica
```

## Adicionar um estudo de caso

1. Crie `src/content/cases/pt/<slug>.md` e `src/content/cases/en/<slug>.md` com o mesmo `slug`.
2. Preencha o frontmatter (`title`, `summary`, `order`, `categories`, `stack`, `role`, `context`, `period`,
   `diagram`). O schema em `src/content.config.ts` valida tudo no build.
3. Escreva o corpo com as seções `##` (visão geral, contexto, problema, ... aprendizados).
4. Rode `npm run verify` e faça push para `main`.

Detalhes em [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Demais documentos: [arquitetura](docs/ARCHITECTURE.md),
[design system](docs/DESIGN_SYSTEM.md), [requisitos](docs/PRODUCT_REQUIREMENTS.md),
[segurança e privacidade](docs/SECURITY_AND_PRIVACY.md), [QA](docs/QA_REPORT.md), [roadmap](docs/ROADMAP.md),
[changelog](docs/CHANGELOG.md).

## Licença do conteúdo

O código pode ser usado como referência. Textos, estudos de caso e identidade pertencem ao autor.
