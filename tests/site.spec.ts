import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { site } from '../src/data/site';

const slugs = [
  'data-analytics-portal',
  'accounting-data-engineering',
  'ai-accounting-automation',
  'bi-controllership',
  'multi-company-integration',
];
const pages = [
  './', 'en/', 'curriculo/', 'en/resume/',
  ...slugs.map((s) => `projetos/${s}/`),
  ...slugs.map((s) => `en/projects/${s}/`),
];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('home PT renders key sections without console errors', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('./');
  await expect(page).toHaveTitle(/Diego Murilo dos Santos/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Diego Murilo dos Santos');
  for (const id of ['about', 'projects', 'leadership', 'stack', 'experience', 'education', 'contact']) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  await expect(page.locator('[data-case-grid] > article')).toHaveCount(5);
  expect(errors).toEqual([]);
});

test('language switch keeps the equivalent page', async ({ page }) => {
  await page.goto('projetos/multi-company-integration/');
  await page.getByTestId('lang-switch').click();
  await expect(page).toHaveURL(/\/en\/projects\/multi-company-integration\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Multi-Company Integration, Governance & Data Security');
  await page.getByTestId('lang-switch').click();
  await expect(page).toHaveURL(/\/projetos\/multi-company-integration\/$/);
});

test('project filters show only matching cases', async ({ page }) => {
  await page.goto('./');
  const cards = page.locator('[data-case-grid] > article');
  await page.getByRole('button', { name: 'Business Intelligence', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Business Intelligence', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(cards.filter({ visible: true })).toHaveCount(2);
  await page.getByRole('button', { name: 'Data Engineering', exact: true }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(4);
  await page.getByRole('button', { name: 'Cloud', exact: true }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'Todos' }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(5);
});

test('mobile menu opens, closes and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('en/');
  const toggle = page.locator('#menu-toggle');
  const nav = page.locator('#site-nav');
  await expect(nav).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await toggle.click();
  await nav.getByRole('link', { name: 'Experience' }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(nav).toBeHidden();
});

test('every case page renders diagram, notice and next link', async ({ page }) => {
  test.slow(); // visits 10 pages; WebKit under parallel load needs the headroom
  for (const p of pages.filter((x) => x.includes('project'))) {
    const errors = trackErrors(page);
    await page.goto(p);
    await expect(page.locator('figure').first()).toBeVisible();
    await expect(page.locator('.notice')).toBeVisible();
    expect(errors, p).toEqual([]);
  }
  await page.goto('projetos/bi-controllership/');
  await expect(page.getByText('Demonstração ilustrativa com dados fictícios.')).toBeVisible();
  await page.goto('en/projects/bi-controllership/');
  await expect(page.getByText('Illustrative demo with fictitious data.')).toBeVisible();
});

test('all internal links resolve and anchors exist', async ({ page, request, baseURL }) => {
  test.slow();
  const origin = new URL(baseURL!).origin;
  const seen = new Set<string>();
  for (const p of pages) {
    await page.goto(p);
    const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const h of hrefs) if (h.startsWith(origin)) seen.add(h);
  }
  for (const url of seen) {
    const [path, hash] = url.split('#');
    const res = await request.get(path);
    expect(res.status(), url).toBe(200);
    if (hash) expect(await res.text(), url).toContain(`id="${hash}"`);
  }
  expect(seen.size).toBeGreaterThan(20);
});

test('static assets, sitemap and robots are served', async ({ request }) => {
  for (const a of ['favicon.svg', 'og-pt.png', 'og-en.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap-index.xml']) {
    expect((await request.get(a)).status(), a).toBe(200);
  }
  const sitemap = await (await request.get('sitemap-0.xml')).text();
  expect(sitemap).toContain('/professional-portfolio/en/projects/multi-company-integration/');
  expect(sitemap).not.toContain('gcp-data-lab');
});

test('unknown route shows the 404 page', async ({ page }) => {
  const res = await page.goto('nao-existe/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
});

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const p of ['./', 'en/', 'projetos/bi-controllership/', 'en/projects/ai-accounting-automation/', 'curriculo/', 'en/resume/']) {
      await page.goto(p);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${p} @ ${width}`).toBeLessThanOrEqual(0);
    }
  });
}

test('keyboard: skip link is first focusable and moves focus to main', async ({ page, browserName }) => {
  await page.goto('./');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  if (browserName === 'webkit') {
    // WebKit's Tab skips links unless the user enables "tab to links"; assert DOM order instead
    const first = await page.evaluate(() => document.querySelector('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')?.textContent?.trim());
    expect(first).toBe('Pular para o conteúdo');
    await skip.focus();
  } else {
    await page.keyboard.press('Tab');
  }
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

for (const p of ['./', 'en/', 'curriculo/', 'projetos/bi-controllership/', 'en/projects/multi-company-integration/']) {
  test(`axe WCAG 2.2 AA: ${p}`, async ({ page }) => {
    await page.goto(p);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}

test('regression: GCP lab case is gone from routes, pages and sitemap', async ({ page, request }) => {
  for (const r of ['projetos/gcp-data-lab/', 'en/projects/gcp-data-lab/']) {
    expect((await request.get(r)).status(), r).toBe(404);
  }
  for (const p of ['./', 'en/', 'curriculo/', 'en/resume/']) {
    await page.goto(p);
    const html = await page.content();
    expect(html, p).not.toMatch(/gcp-data-lab|Laboratório|Data Engineering Lab|mentoria|mentorship/i);
  }
  const sitemap = await (await request.get('sitemap-0.xml')).text();
  expect(sitemap.match(/\/projetos\//g)).toHaveLength(5);
  expect(sitemap.match(/\/en\/projects\//g)).toHaveLength(5);
});

test('profile photo renders in header, hero and résumé', async ({ page }) => {
  for (const p of ['./', 'en/', 'curriculo/']) {
    await page.goto(p);
    const imgs = page.locator('img[src*="photo-"], img[src*="avatar-"]');
    expect(await imgs.count(), p).toBeGreaterThanOrEqual(2);
    for (const img of await imgs.all()) {
      await expect(img).toBeVisible();
      expect(await img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    }
  }
  await page.goto('./');
  await expect(page.getByTestId('profile-photo')).toHaveAttribute('alt', 'Foto profissional de Diego Murilo dos Santos');
});

test('résumé PDF download works in both languages', async ({ page, request }) => {
  for (const [p, file] of [['./', site.cv.pt], ['en/resume/', site.cv.en]] as const) {
    await page.goto(p);
    const link = page.getByTestId('cv-download');
    await expect(link).toHaveAttribute('download', '');
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe(file.split('/').pop());
    const res = await request.get(file.slice(1));
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
    const body = await res.body();
    expect(body.subarray(0, 5).toString()).toBe('%PDF-');
    expect(body.toString('latin1')).not.toMatch(/99259|Itapo/i);
  }
});

test('LinkedIn link matches configuration', async ({ page }) => {
  await page.goto('./');
  const links = page.locator('a[href*="linkedin.com"]');
  if (site.linkedin) {
    expect(await links.count()).toBeGreaterThanOrEqual(2); // contact + footer
    await expect(links.first()).toHaveAttribute('href', site.linkedin);
  } else {
    await expect(links).toHaveCount(0); // never a placeholder link
  }
});

test('external links respond', async ({ request }) => {
  for (const url of [site.github, site.repo, site.linkedin].filter(Boolean)) {
    const res = await request.get(url, { maxRedirects: 5 });
    // LinkedIn answers automated clients with 999; it still proves the URL resolves.
    expect([200, 999], url).toContain(res.status());
  }
});
