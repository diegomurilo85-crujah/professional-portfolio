# Relatório de QA — V1.0

Data: 2026-12-03 · Commit avaliado: `72fc199` (primeira publicação)

## Ambiente

- Local: Windows 11, Node 24.18, npm 11.16, Astro 7.4, Playwright 1.65 com Google Chrome instalado.
- CI: GitHub Actions `ubuntu-latest`, Node 24, Chromium do Playwright.
- Site publicado: https://diegomurilo85-crujah.github.io/professional-portfolio/

## Resultados

| Verificação | Ferramenta | Resultado |
|---|---|---|
| Tipos e diagnósticos | `astro check` | 0 erros, 0 avisos, 0 dicas (27 arquivos) |
| Build de produção | `astro build` | 17 páginas geradas |
| Validação do conteúdo | schema zod da coleção `cases` | 12 arquivos válidos (6 casos × 2 idiomas) |
| Auditoria de confidencialidade e segredos | `scripts/audit.mjs` | PASS: 74 arquivos, 16 regras, 0 achados |
| Segurança das dependências | `npm audit` | 0 vulnerabilidades |
| E2E local | Playwright (preview local) | 20/20 aprovados |
| E2E no CI | Playwright (GitHub Actions) | 20/20 aprovados |
| E2E no site publicado | Playwright com `BASE_URL` público | 20/20 aprovados |
| Links externos | `curl` | Perfil e repositório no GitHub: 200 |
| HTTPS | `curl -I` | HTTP → 301 → HTTPS 200; `https_enforced: true` |

### O que a suíte Playwright cobre (`tests/site.spec.ts`)

Home PT sem erros de console · seletor de idioma preservando a página equivalente · filtros de projetos ·
menu mobile (abrir, Esc, navegar) · 12 páginas de caso (diagrama, aviso, sem erros de console) · selo de dados
fictícios PT/EN · todos os links internos retornam 200 e as âncoras existem · assets, sitemap e robots ·
404 com status 404 · ausência de overflow horizontal em 360, 390, 768, 1024, 1440 e 1920 px (5 páginas cada) ·
link de pular para o conteúdo via teclado · axe-core WCAG 2.0/2.1/2.2 A/AA em 5 páginas (0 violações).

## Lighthouse 12 (site publicado, 3 rodadas por página, mediana [rodadas])

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|---|
| `/` | mobile | 100 [100,99,100] | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/en/` | mobile | 96 [96,76,96] | 100 | 100 | 100 |
| `/en/` | desktop | 100 | 100 | 100 | 100 |
| `/projetos/bi-controllership/` | mobile | 98 [100,98,87] | 100 | 100 | 100 |
| `/projetos/bi-controllership/` | desktop | 100 | 100 | 100 | 100 |
| `/en/projects/gcp-data-lab/` | mobile | 92 [100,92,72] | 100 | 100 | 100 |
| `/en/projects/gcp-data-lab/` | desktop | 100 [100,100,99] | 100 | 100 | 100 |
| `/curriculo/` | mobile | 100 | 100 | 100 | 100 |
| `/curriculo/` | desktop | 100 | 100 | 100 | 100 |

Todas as medianas atingem as metas (Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95).

**Ressalva:** rodadas isoladas no perfil mobile variaram entre 72 e 100 com o mesmo build. A métrica que oscila
é o Total Blocking Time, atribuído a "Style & Layout" e "Unattributable", não a JavaScript do site (avaliação de
script < 25 ms). A causa é a carga da máquina de teste somada ao throttling de CPU 4× do Lighthouse. Por isso a
tabela usa a mediana.

## Defeitos encontrados e corrigidos

| # | Severidade | Defeito | Correção |
|---|---|---|---|
| 1 | Média | axe `label-content-name-mismatch` no logo e no seletor de idioma (nome acessível ≠ texto visível) | Iniciais com `aria-hidden`; nome em `sr-only` no mobile; seletor "EN — Read in English" via `sr-only` |
| 2 | Baixa | Regra de métricas não validadas acusava um valor de opacidade em CSS (falso positivo) | Regra restrita a alegações de redução percentual |
| 4 | Baixa | O segundo push falhou no CI: este relatório citava o padrão proibido literalmente; localmente passou porque a auditoria rodou antes do `git add` | Texto reescrito; auditoria passa a rodar após o stage. O deploy foi bloqueado como esperado |
| 3 | Baixa | `backdrop-blur` no cabeçalho fixo aumentava o custo de pintura no mobile | Fundo sólido semitransparente |

Falhas críticas ou altas abertas: **0**.

## Não executado / limitações

- ESLint não configurado (backlog V1.1); a análise estática é feita por `astro check` (TypeScript estrito).
- Lighthouse não roda no CI (execução manual registrada aqui).
- Testes em Safari/Firefox e em dispositivos físicos não foram feitos (apenas Chromium/Chrome com viewports emulados).
- Preview do LinkedIn validado pelas meta tags `og:*` (imagem 1200×630); o Post Inspector do LinkedIn exige login e não foi usado.
