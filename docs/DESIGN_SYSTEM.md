# Design system

Direção: plataforma corporativa de tecnologia. Azul-marinho profundo, grafite, ciano como único destaque,
bordas discretas, tipografia limpa, quase nenhum gradiente e animações apenas funcionais.

## Tokens de cor (`src/styles/global.css` → `@theme`)

| Token | Valor | Uso |
|---|---|---|
| `ink-950` | `#0B1220` | Fundo principal |
| `ink-900` | `#111C2E` | Fundo secundário, cards |
| `ink-800` | `#18263B` | Superfícies elevadas (KPIs, etapas de diagrama) |
| `ink-700` | `#1F3049` | Reserva |
| `line` | `#26364D` | Bordas padrão |
| `line-strong` | `#36506F` | Bordas de botões, etapas planejadas (tracejado) |
| `accent` | `#38BDF8` | Destaque, botão primário, foco |
| `accent-soft` | `#7DD3FC` | Links e texto de destaque sobre fundo escuro |
| `fg` | `#F1F5F9` | Texto principal |
| `muted` | `#94A3B8` | Texto secundário |
| `warn` | `#FBBF24` | Selo "dados fictícios" |

### Contraste (WCAG 2.2 AA)

| Par | Razão aprox. |
|---|---|
| `fg` sobre `ink-950` | 17:1 |
| `muted` sobre `ink-950` | 7,3:1 |
| `muted` sobre `ink-800` | 6:1 |
| `accent` sobre `ink-950` | 8,6:1 |
| `ink-950` sobre `accent` (botão primário) | 8,6:1 |

Validado também pelo axe-core na suíte Playwright (regra `color-contrast`).

## Tipografia

- Sans: Inter Variable (auto-hospedada), fallback `system-ui`.
- Mono: `ui-monospace`, Cascadia Code, Consolas — rótulos técnicos, datas, chips, eyebrows.
- Escala: H1 hero 36→60 px; H1 de caso 30→48 px; H2 de seção 30 px; H2 de caso 22 px; corpo 16–18 px; meta 12–14 px.
- Altura de linha 1,6 no corpo; `text-balance` em títulos.

## Espaçamento e grid

- Container: `max-width: 72rem`, padding lateral 20 px (32 px a partir de 768 px).
- Seções: `py-16` (64 px); hero `py-16 md:py-24`.
- Grids: 1 → 2 (`md`) → 3/4 (`lg`) colunas; gap 16 px.
- Raio: cards 14 px, botões 10 px, chips totalmente arredondados.

## Componentes

| Componente | Arquivo | Notas |
|---|---|---|
| Header | `components/Header.astro` | Fixo; foto 36 px (`avatar-80.webp`, decorativa, `alt=""`) + nome; nav inline ≥ 1024 px, menu com `aria-expanded` abaixo disso; Esc fecha |
| Footer | `components/Footer.astro` | LinkedIn (quando configurado), GitHub e código-fonte |
| Foto | `views/Home.astro`, `views/Resume.astro` | WebP 320/640 com `srcset`, `width`/`height` fixos, borda `line-strong`, `alt` descritivo |
| CaseCard | `components/CaseCard.astro` | Card inteiro clicável (link com `::after`), glifo do pipeline gerado do diagrama |
| Diagram | `components/Diagram.astro` | Etapas do frontmatter; horizontal em `lg`, vertical no mobile |
| DreDemo | `components/DreDemo.astro` | KPIs, tabela da DRE e gráfico SVG; selo "Demonstração ilustrativa com dados fictícios" |
| `.card`, `.chip`, `.btn`, `.btn-primary`, `.link`, `.eyebrow`, `.notice`, `.prose-case` | `styles/global.css` | Classes de componente reutilizáveis |

## Padrões de acessibilidade

- HTML semântico: `header`, `nav`, `main`, `article`, `section` com `aria-labelledby`, `figure/figcaption`, `dl`.
- Link "Pular para o conteúdo" como primeiro foco.
- Foco visível: contorno ciano de 2 px em todos os elementos interativos.
- Alvos de toque ≥ 44 px (botões, filtros, seletor de idioma, menu).
- Filtros com `aria-pressed` e região `aria-live` informando a quantidade exibida.
- Gráficos com `role="img"` + `aria-label`; dados também em tabela com `caption`.
- `lang` no `<html>` e no link do idioma alternativo; `hreflang` no `<head>`.
- `prefers-reduced-motion`: desliga rolagem suave e transições.
- Estilos de impressão para o currículo.

## Não fazer

Barras ou percentuais de habilidade, gradientes chamativos, ícones decorativos, animações de entrada,
fotos de banco de imagem, números não comprovados.
