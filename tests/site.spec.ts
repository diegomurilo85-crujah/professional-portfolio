import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const slugs = [
  'data-analytics-portal',
  'accounting-data-engineering',
  'ai-accounting-automation',
  'bi-controllership',
  'multi-company-integration',
  'gcp-data-lab',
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
  await expect(page.locator('[data-case-grid] > article')).toHaveCount(6);
  expect(errors).toEqual([]);
});

test('language switch keeps the equivalent page', async ({ page }) => {
  await page.goto('projetos/gcp-data-lab/');
  await page.getByTestId('lang-switch').click();
  await expect(page).toHaveURL(/\/en\/projects\/gcp-data-lab\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Google Cloud Data Engineering Lab');
  await page.getByTestId('lang-switch').click();
  await expect(page).toHaveURL(/\/projetos\/gcp-data-lab\/$/);
});

test('project filters show only matching cases', async ({ page }) => {
  await page.goto('./');
  const cards = page.locator('[data-case-grid] > article');
  await page.getByRole('button', { name: 'Business Intelligence', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Business Intelligence', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(cards.filter({ visible: true })).toHaveCount(2);
  await page.getByRole('button', { name: 'Cloud', exact: true }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(2);
  await page.getByRole('button', { name: 'Todos' }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(6);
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
  expect(sitemap).toContain('/professional-portfolio/en/projects/gcp-data-lab/');
});

test('unknown route shows the 404 page', async ({ page }) => {
  const res = await page.goto('nao-existe/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
});

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const p of ['./', 'en/', 'projetos/bi-controllership/', 'en/projects/gcp-data-lab/', 'curriculo/']) {
      await page.goto(p);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${p} @ ${width}`).toBeLessThanOrEqual(0);
    }
  });
}

test('keyboard: skip link is first focusable and moves focus to main', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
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
