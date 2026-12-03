// Captures evidence screenshots. Usage: node scripts/screens.mjs <baseUrl> <outDir>
import { chromium } from '@playwright/test';
const [base = 'http://localhost:4321/professional-portfolio/', out = 'screens'] = process.argv.slice(2);
const shots = [
  ['home-pt-desktop', '', 1440, false], ['home-pt-full', '', 1440, true], ['projetos-pt', '#projects', 1440, false],
  ['case-bi-pt', 'projetos/bi-controllership/', 1440, true], ['case-tax-en', 'en/projects/ai-accounting-automation/', 1440, true], ['resume-en-mobile', 'en/resume/', 390, true],
  ['home-en-desktop', 'en/', 1440, false], ['home-pt-mobile', '', 390, true], ['case-pt-mobile', 'projetos/data-analytics-portal/', 390, false],
  ['resume-pt', 'curriculo/', 1024, true],
];
const browser = await chromium.launch({ channel: 'chrome' });
for (const [name, path, width, full] of shots) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(base + path, { waitUntil: 'networkidle' });
  if (path.startsWith('#')) await page.locator(path).scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: full });
  await page.close();
}
await browser.close();
console.log(`saved ${shots.length} screenshots to ${out}`);
