# Relatório de QA — V1.1

Data: 2026-12-03 · Commit avaliado: `e8794e0` (versão 1.1.0)

## Ambiente

- Local: Windows 11, Node 24.18, npm 11.16, Astro 7.4, Playwright 1.65 (Google Chrome, Firefox 159, WebKit 27.2).
- CI: GitHub Actions `ubuntu-latest`, Node 24, Chromium do Playwright.
- Site publicado: https://diegomurilo85-crujah.github.io/professional-portfolio/

## Resultados

| Verificação | Ferramenta | Resultado |
|---|---|---|
| Tipos e diagnósticos | `astro check` | 0 erros, 0 avisos, 0 dicas |
| Build de produção | `astro build` | 15 páginas geradas + 2 PDFs |
| Validação do conteúdo | schema zod da coleção `cases` | 10 arquivos válidos (5 casos × 2 idiomas) |
| Auditoria de confidencialidade e segredos | `scripts/audit.mjs` | PASS: 73 arquivos, 19 regras, 0 achados |
| Segurança das dependências | `npm audit` | 0 vulnerabilidades |
| E2E local, Chromium | Playwright (preview local) | 25/25 aprovados |
| E2E no CI | Playwright (GitHub Actions) | 25/25 aprovados |
| E2E no site publicado, Chromium | Playwright com `BASE_URL` público | 25/25 aprovados |
| E2E no site publicado, Firefox + WebKit | Playwright com `BASE_URL` público | 50/50 aprovados |
| Rota do caso removido | `curl` | 404 |
| PDF do currículo | `curl -I` | 200, `application/pdf` |

### O que a suíte cobre (`tests/site.spec.ts`)

Home sem erros de console · seletor de idioma preservando a página equivalente · filtros (contagens por categoria) ·
menu mobile · 10 páginas de caso (diagrama, aviso, sem erros) · selo de dados fictícios · links internos e âncoras ·
assets, sitemap e robots · 404 · ausência de overflow em 360–1920 px (6 páginas cada) · skip link por teclado ·
axe-core WCAG 2.2 AA em 5 páginas · **novos na V1.1:** regressão do caso removido (rotas 404, texto e sitemap com
exatamente 5 casos por idioma), foto no cabeçalho/hero/currículo com `alt`, download do PDF nos dois idiomas
(nome, tipo, assinatura `%PDF-`, sem telefone ou cidade), LinkedIn condicionado à configuração, links externos.

## Lighthouse 12 (site publicado, 3 rodadas por página, mediana)

| Página | Perfil | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|---|
| `/` | mobile | 100 | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/en/` ¹ | mobile | 99 | 100 | 100 | 100 |
| `/en/` ¹ | desktop | 100 | 100 | 100 | 100 |
| `/projetos/bi-controllership/` | mobile | 99 | 100 | 100 | 100 |
| `/projetos/bi-controllership/` | desktop | 100 | 100 | 100 | 100 |
| `/en/projects/ai-accounting-automation/` ¹ | mobile | 100 | 100 | 100 | 100 |
| `/en/projects/ai-accounting-automation/` ¹ | desktop | 100 | 100 | 100 | 100 |
| `/curriculo/` | mobile | 100 | 100 | 100 | 100 |
| `/curriculo/` | desktop | 100 | 100 | 100 | 100 |

Todas as medianas atingem as metas (Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95).

¹ **Páginas em inglês medidas com o tradutor do Chrome desligado** (`--disable-features=Translate --lang=en-US`).
Com o navegador de teste em pt-BR, o Chrome executa a detecção de idioma do tradutor no main thread ao abrir uma
página `lang="en"`, o que somou até 2,7 s de Total Blocking Time "não atribuível" (Performance 71–97). Na mesma
página, com o tradutor desligado, o TBT ficou em 0–20 ms. Script do site: < 40 ms por página.

**Foto:** teste A/B local da home com e sem a foto: Performance 98–99 nos dois casos. O LCP é um parágrafo de texto
(1,2–1,4 s no mobile); a foto (`photo-640.webp`, 20 KB) não entra no caminho crítico.

**Variação:** rodadas isoladas oscilam com a carga da máquina de teste (throttling de CPU 4× do Lighthouse); por
isso a mediana. Uma rodada mobile do caso em inglês teve SEO 92 por falha transitória ao buscar o `robots.txt`.

## Defeitos encontrados e corrigidos

| # | Severidade | Defeito | Correção |
|---|---|---|---|
| 1 | Média | Firefox e WebKit falhavam localmente com conexão recusada: o `astro preview` escuta só em `::1` para `localhost` | Servidor e `baseURL` dos testes fixados em `127.0.0.1` |
| 2 | Baixa | No WebKit, Tab não foca links (preferência padrão do Safari) e o teste do skip link falhava | No WebKit, o teste verifica que o skip link é o primeiro focável no DOM e que Enter leva a `#main` |
| 3 | Baixa | A regra de nome de empresa da auditoria tinha `\b` corrompido (caractere de controle) | Regra reescrita e verificada |
| 4 | Baixa | Imagem de compartilhamento: subtítulo sobreposto à foto | Largura dos textos limitada |

Falhas críticas ou altas abertas: **0**.

## Não executado / limitações

- Firefox e WebKit: aprovados contra o site publicado. Contra o servidor local, a execução com 3 navegadores em
  paralelo teve timeouts intermitentes de carregamento (o mesmo teste passa isolado); o CI roda só Chromium.
- WebKit no Windows não é o Safari do macOS/iOS; testes em dispositivos físicos não foram feitos.
- ESLint não configurado; a análise estática é feita por `astro check` (TypeScript estrito).
- Lighthouse não roda no CI (execução manual registrada aqui).
- Preview do LinkedIn validado pelas meta tags `og:*`; o Post Inspector exige login e não foi usado.
