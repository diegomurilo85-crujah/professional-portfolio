# Publicação e manutenção

## Pipeline

Push em `main` → GitHub Actions (`.github/workflows/deploy.yml`):

1. `npm ci`
2. `npm run check` — tipos e diagnósticos Astro
3. `npm run build` — gera `dist/`
4. `npm run audit` — auditoria de confidencialidade (bloqueia o deploy se houver achado)
5. `npx playwright install --with-deps chromium` + `npm test` — E2E, links, overflow, axe WCAG, regressões
6. Upload do artefato e deploy no GitHub Pages (job `deploy`, ambiente `github-pages`)

Pull requests rodam os passos 1–5 sem publicar.

URL: https://diegomurilo85-crujah.github.io/professional-portfolio/

`astro.config.mjs` define `site` e `base: '/professional-portfolio'`. Se o repositório for renomeado ou um domínio
próprio for usado, ajuste `site`/`base`, `public/robots.txt` e `site.repo` em `src/data/site.ts`.

## Rotinas de atualização

| Tarefa | Onde / comando |
|---|---|
| Novo estudo de caso | `src/content/cases/pt/<slug>.md` + `src/content/cases/en/<slug>.md` (ver README) |
| Experiência, formação, stack, liderança | `src/data/profile.ts` (campos `pt`/`en`) |
| Contatos (e-mail, LinkedIn) | `src/data/site.ts` — campo vazio oculta o item |
| Textos de interface | `src/i18n.ts` |
| Foto | `npm run photo -- <arquivo-original>` → `public/photo-*.webp`, `public/avatar-80.webp` |
| Currículo em PDF | `npm run build && npm run preview` e, em outro terminal, `npm run cv` → `public/cv/*.pdf`; depois `npm run build` |
| Imagem de compartilhamento | `npm run og` |

O PDF é gerado a partir da página HTML do currículo. Sempre que `profile.ts` mudar, regenere o PDF.

## Publicar uma nova versão

```bash
git add -A
npm run verify          # check + build + audit + testes
git commit -m "feat: ..."
git push                # o Actions publica em ~2 min
```

Testes multi-navegador (local): `npx playwright install firefox webkit` e `BROWSERS=all npm test`.
Testes contra o site publicado: `BASE_URL=https://diegomurilo85-crujah.github.io/professional-portfolio/ npm test`.

Registre a mudança em [CHANGELOG.md](CHANGELOG.md) e atualize `version` no `package.json`.

## Rollback

`git revert <commit> && git push` — o pipeline republica a versão anterior.
