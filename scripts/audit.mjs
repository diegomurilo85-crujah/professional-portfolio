// Confidentiality and secret scan for everything that gets published.
// Scans dist/ (the deployed site) plus every git-tracked file. Exits 1 on any finding.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const rules = [
  // Secrets and credentials
  ['GitHub token', /gh[pousr]_[A-Za-z0-9]{20,}/],
  ['Google API key', /AIza[0-9A-Za-z_-]{30,}/],
  ['OpenAI-style key', /\bsk-[A-Za-z0-9_-]{20,}/],
  ['AWS key', /AKIA[0-9A-Z]{16}/],
  ['Private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['JWT', /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{5,}/],
  ['Supabase service key/url', /service_role|[a-z0-9]{20}\.supabase\.co/i],
  ['Env assignment', /^(?:export\s+)?[A-Z_]*(?:SECRET|TOKEN|PASSWORD|API_KEY)[A-Z_]*\s*=\s*\S+/m],
  // Personal data that must not be published
  ['Phone number', /99259[-\s]?1178|\(41\)\s?9\d{4}/],
  ['City / address', /itapo[aá]/i],
  ['CPF', /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b|04416938900/],
  ['CNPJ', /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/],
  ['Local path', /[A-Z]:[\\/]Users[\\/]|\\Usuario\\|\/Usuario\//i],
  // Unvalidated claims and private project/client identifiers (see internal discovery)
  ['Unvalidated metric', /redu\w*[^.]{0,40}90\s?%|1\.?500\+?\s*(?:clientes|clients)|100\+?\s*dashboards|mais de 10 anos|10\+ years/i],
  ['Unconfirmed employer', /ex[ií]mio/i],
  // Third element: files allowed to contain the pattern (the regression test asserts its absence on the site).
  ['Private career info', /recoloca[cç][aã]o|candidatura|mentoria|mentorship|interview prep|prepara[cç][aã]o para entrevista/i, /^tests\//],
  ['Target company name', /\bDOT\b/],
  ['GCP lab (removed in 1.1)', /gcp-data-lab|event-analytics-pipeline|analytics-lab/i, /^tests\//],
  ['Private repo/client id', /k5n2a0p|neocode|contel-bi|stylelife|lead-finder|open-jarvis|projeto-x|dataview/i],
];

const textExt = /\.(html|xml|txt|json|js|mjs|cjs|ts|astro|md|css|svg|yml|yaml|webmanifest)$/i;
const self = 'scripts/audit.mjs';

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

let files = [];
if (existsSync('dist')) files.push(...walk('dist'));
try {
  files.push(...execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean));
} catch {
  for (const d of ['src', 'public', 'docs', 'scripts', 'tests']) if (existsSync(d)) files.push(...walk(d));
  files.push(...['README.md', 'package.json', 'astro.config.mjs'].filter(existsSync));
}
files = [...new Set(files.map((f) => f.replaceAll('\\', '/')))].filter((f) => textExt.test(f) && f !== self && f !== 'package-lock.json');

const findings = [];
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const [name, re, allow] of rules) {
    if (allow?.test(f)) continue;
    const m = text.match(re);
    if (m) findings.push(`${f}: ${name} -> "${m[0].slice(0, 40)}"`);
  }
}

console.log(`Audit scanned ${files.length} files, ${rules.length} rules.`);
if (findings.length) {
  console.error(`FAIL: ${findings.length} finding(s)\n` + findings.join('\n'));
  process.exit(1);
}
console.log('PASS: no secrets, personal data or unvalidated claims found.');
