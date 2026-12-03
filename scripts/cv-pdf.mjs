// Renders the sanitized résumé pages (PT/EN) to PDF in public/cv/.
// The HTML pages carry no phone or address, so neither does the PDF.
// Usage: npm run build && npm run preview, then: node scripts/cv-pdf.mjs [baseUrl]
import { chromium } from '@playwright/test';

const base = process.argv[2] ?? 'http://localhost:4321/professional-portfolio/';
const out = { 'curriculo/': 'public/cv/diego-murilo-dos-santos-curriculo.pdf', 'en/resume/': 'public/cv/diego-murilo-dos-santos-resume.pdf' };

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
for (const [path, file] of Object.entries(out)) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  const text = await page.locator('main').innerText();
  if (/99259|itapo/i.test(text)) throw new Error(`${path}: personal data found, aborting`);
  await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('PDF:', file);
}
await browser.close();
