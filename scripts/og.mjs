// Generates public/og-pt.png, public/og-en.png (1200x630) and public/apple-touch-icon.png.
// Run: npm run og  (uses the locally installed Google Chrome)
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const photo = `data:image/webp;base64,${readFileSync('public/photo-640.webp').toString('base64')}`;

const card = (tagline) => `<!doctype html><html><head><style>
  body{margin:0;width:1200px;height:630px;background:#0b1220;color:#f1f5f9;font-family:"Segoe UI",Inter,system-ui,sans-serif;position:relative;overflow:hidden}
  .grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(38,54,77,.45) 1px,transparent 1px),linear-gradient(to bottom,rgba(38,54,77,.45) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(ellipse 70% 70% at 80% 20%,#000 30%,transparent 75%)}
  .wrap{position:absolute;inset:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
  .mono{font-family:Consolas,ui-monospace,monospace;color:#38bdf8;letter-spacing:.1em;font-size:20px;text-transform:uppercase}
  h1{font-size:76px;line-height:1.05;margin:24px 0 0;font-weight:700;letter-spacing:-.02em}
  p{font-size:32px;color:#7dd3fc;margin:20px 0 0;max-width:900px}
  .row{display:flex;gap:14px}
  .chip{border:1px solid #36506f;border-radius:999px;padding:8px 18px;font-family:Consolas,monospace;font-size:20px;color:#94a3b8}
  .photo{position:absolute;right:0;top:0;width:260px;height:260px;border-radius:24px;border:2px solid #36506f;object-fit:cover}
  h1,p,.mono{max-width:740px}
</style></head><body><div class="grid"></div><div class="wrap">
  <div><img class="photo" src="${photo}"><div class="mono">Data Engineering | Analytics | Project Leadership</div>
  <h1>Diego Murilo<br>dos Santos</h1><p>${tagline}</p></div>
  <div class="row"><span class="chip">SQL</span><span class="chip">Python</span><span class="chip">BigQuery</span><span class="chip">Google Cloud</span><span class="chip">Power BI</span><span class="chip">ETL/ELT</span></div>
</div></body></html>`;

const icon = `<!doctype html><html><body style="margin:0"><div style="width:180px;height:180px;background:#0b1220;display:grid;place-items:center;font:700 64px Consolas,monospace;color:#38bdf8">DM</div></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, tagline] of [
  ['pt', 'Transformando dados em soluções estratégicas e resultados de negócio.'],
  ['en', 'Turning data into strategic solutions and business results.'],
]) {
  await page.setContent(card(tagline));
  await page.screenshot({ path: `public/og-${lang}.png` });
}
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();
console.log('OG images and apple-touch-icon generated.');
