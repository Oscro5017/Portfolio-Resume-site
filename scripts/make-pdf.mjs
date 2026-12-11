// Run from site/:  node scripts/make-pdf.mjs   (optional env CHROME_PATH=<browser exe>)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'pdf');

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
].filter(Boolean);

const browser = CANDIDATES.find((p) => fs.existsSync(p));
if (!browser) {
  console.error('No Chrome/Edge found. Tried:\n  ' + CANDIDATES.join('\n  ') + '\nSet CHROME_PATH to a browser executable.');
  process.exit(1);
}
console.log('Browser: ' + browser);

fs.mkdirSync(OUT_DIR, { recursive: true });
const jobs = [];
for (const [page, name] of [['resume', 'Resume'], ['portfolio', 'Portfolio']])
  for (const [lang, suffix] of [['th', 'TH'], ['en', 'EN']])
    jobs.push({ page, lang, out: path.join(OUT_DIR, `${name}-${suffix}.pdf`) });

let failed = false;
for (const { page, lang, out } of jobs) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'make-pdf-'));
  const url = pathToFileURL(path.join(ROOT, `${page}.html`)).href + `?lang=${lang}`;
  fs.rmSync(out, { force: true });
  try {
    const r = spawnSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${profile}`,
      '--no-pdf-header-footer',
      '--virtual-time-budget=5000',
      `--print-to-pdf=${out}`,
      url
    ], { timeout: 60000, encoding: 'utf8' });
    const size = fs.existsSync(out) ? fs.statSync(out).size : 0;
    if (r.error || r.status !== 0 || size === 0) {
      failed = true;
      console.error(`FAIL ${path.basename(out)} (${url}): ` +
        (r.error ? r.error.message : `exit ${r.status}`) + `, size ${size}\n${r.stderr || ''}`);
    } else {
      console.log(`OK   ${path.relative(ROOT, out)} ${size} bytes`);
    }
  } finally {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
process.exit(failed ? 1 : 0);
