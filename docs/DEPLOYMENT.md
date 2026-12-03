# Publicação e manutenção

## Pipeline

Push em `main` → GitHub Actions (`.github/workflows/deploy.yml`):

1. `npm ci`
2. `npm run check` — tipos e diagnósticos Astro
3. `npm run build` — gera `dist/`
4. `npm run audit` — auditoria de confidencialidade (bloqueia o deploy se houver achado)
5. `npx playwright install --with-deps chromium` + `npm test` — E2E, links, overflow, axe WCAG
6. Upload do artefato e deploy no GitHub Pages (job `deploy`, ambiente `github-pages`)

Pull requests rodam os passos 1–5 sem publicar.

URL: https://diegomurilo85-crujah.github.io/professional-portfolio/

## Configuração inicial (já realizada)

```bash
gh repo create professional-portfolio --public --source . --push
gh api -X POST repos/<owner>/professional-portfolio/pages -f build_type=workflow
```

`astro.config.mjs` define `site` e `base: '/professional-portfolio'`. Se o repositório for renomeado ou um domínio
próprio for usado, ajuste `site`/`base`, `public/robots.txt` e `site.repo` em `src/data/site.ts`.

## Rotinas de atualização

| Tarefa | Onde |
|---|---|
| Novo estudo de caso | `src/content/cases/pt/<slug>.md` + `src/content/cases/en/<slug>.md` (ver README) |
| Experiência, formação, stack, liderança | `src/data/profile.ts` (campos `pt`/`en`) |
| Contatos (e-mail, LinkedIn, foto) | `src/data/site.ts` — campo vazio oculta o item |
| Textos de interface | `src/i18n.ts` |
| Imagem de compartilhamento | `scripts/og.mjs` → `npm run og` |

Adicionar foto: salve `public/photo.webp` (≈ 320×320) e defina `photo: '/photo.webp'`.
Adicionar LinkedIn: defina `linkedin: 'https://www.linkedin.com/in/<perfil>/'`.

## Publicar uma nova versão

```bash
npm run verify          # check + build + audit + testes
git add -A && git commit -m "feat: ..."
git push                # o Actions publica em ~2–3 min
```

Registre a mudança em [CHANGELOG.md](CHANGELOG.md).

## Rollback

`git revert <commit> && git push` — o pipeline republica a versão anterior.
