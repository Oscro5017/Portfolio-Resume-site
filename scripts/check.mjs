import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const results = [];
let C = null;

const NEEDLES = [
  ['094', '946', '7719'].join(''),
  ['094', '946', '7719'].join('-'),
  ['094', '946', '7719'].join(' '),
  ['0949', '467', '719'].join(' '),
  ['+66', '949', '467', '719'].join(''),
  ['66', '949', '467', '719'].join('')
];
const hasNeedle = (text) => NEEDLES.some((n) => text.includes(n));
function scanFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['assets', 'pdf', '.git', 'node_modules'].includes(e.name)) continue;
      out.push(...scanFiles(fp));
    } else if (/\.(html|js|css|md|mjs)$/i.test(e.name)) {
      if (hasNeedle(fs.readFileSync(fp, 'utf8'))) out.push(path.relative(ROOT, fp));
    }
  }
  return out;
}

function run(name, fn) {
  try { fn(); results.push([name, true]); }
  catch (e) { results.push([name, false, e.message]); }
}
function walk(v, p, cb) {
  if (typeof v === 'string') return cb(v, p);
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${p}[${i}]`, cb));
  if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k], `${p}.${k}`, cb);
}
const need = (c, m) => { if (!c) throw new Error(m); };

run('contentLoads', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js', 'content.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: 'content.js' });
  C = sandbox.window.CONTENT;
  need(C && typeof C === 'object', 'window.CONTENT not set');
  for (const k of ['person', 'cases', 'otherWorks', 'skills', 'education']) need(C[k], 'missing ' + k);
});

run('thEnParity', () => {
  need(C, 'no content');
  const paths = [];
  for (const k of ['name', 'headline', 'goal', 'internship']) paths.push(['person', k]);
  need(Array.isArray(C.cases), 'cases not array');
  C.cases.forEach((_, i) => {
    for (const k of ['title', 'role', 'summary', 'problem', 'design', 'build', 'result']) paths.push(['cases', i, k]);
    for (const k of ['problem', 'design', 'result']) paths.push(['cases', i, 'brief', k]);
  });
  need(Array.isArray(C.otherWorks), 'otherWorks not array');
  C.otherWorks.forEach((_, i) => paths.push(['otherWorks', i, 'desc']));
  need(Array.isArray(C.skills), 'skills not array');
  C.skills.forEach((_, i) => paths.push(['skills', i, 'group']));
  for (const k of ['school', 'program', 'year', 'gpa']) paths.push(['education', k]);
  paths.push(['person', 'photoAlt']);
  for (const pa of paths) {
    const label = pa.join('.');
    const v = pa.reduce((o, k) => (o == null ? undefined : o[k]), C);
    need(v && typeof v === 'object', `${label} missing`);
    for (const l of ['th', 'en'])
      need(typeof v[l] === 'string' && v[l].trim(), `${label}.${l} missing or empty`);
  }
  // extra: any object with exactly one of th/en is a broken translation pair
  const lone = (v, p) => {
    if (Array.isArray(v)) return v.forEach((x, i) => lone(x, `${p}[${i}]`));
    if (v && typeof v === 'object') {
      need(('th' in v) === ('en' in v), `${p} has only one of th/en`);
      for (const k of Object.keys(v)) lone(v[k], `${p}.${k}`);
    }
  };
  lone(C, 'CONTENT');
});

run('threeCasesInOrder', () => {
  need(C, 'no content');
  const ids = C.cases.map((c) => c.id).join(',');
  need(ids === 'erp,ar-furniture,wallboard', 'cases ids: ' + ids);
});

run('noPlaceholders', () => {
  need(C, 'no content');
  walk(C, 'CONTENT', (s, p) => {
    need(!/\b(TODO|TBD|XXX)\b|[Ll]orem/.test(s), `placeholder in ${p}`);
  });
});

run('contactValues', () => {
  need(C, 'no content');
  const p = C.person;
  need(p.email === 'nutthapongchinapanya.work@gmail.com', 'email');
  need(p.line === 'pluem_5017', 'line');
  need(p.github === 'https://github.com/Oscro5017', 'github');
});

run('internshipDates', () => {
  need(C, 'no content');
  const i = C.person.internship;
  need(i.en.includes('Jun 2027') && i.en.includes('Mar 2028'), 'EN dates');
  need(i.th.includes('มิ.ย. 2570') && i.th.includes('มี.ค. 2571'), 'TH dates');
});

run('imagesExist', () => {
  need(C, 'no content');
  for (const c of C.cases)
    for (const img of c.images || [])
      need(fs.existsSync(path.join(ROOT, img)), `missing image ${img}`);
  need(typeof C.person.photo === 'string' && C.person.photo, 'person.photo missing');
  need(fs.existsSync(path.join(ROOT, C.person.photo)), `missing photo ${C.person.photo}`);
});

run('noPhoneAnywhere', () => {
  // The owner removed his phone number everywhere. Needles are built from parts so this script never contains the number.
  const hits = scanFiles(ROOT);
  need(hits.length === 0, 'phone number found in: ' + hits.join(', '));
});

run('casesComplete', () => {
  need(C, 'no content');
  for (const c of C.cases) {
    need((c.images || []).length >= 1, `${c.id} needs >= 1 image`);
    for (const k of ['problem', 'design', 'build', 'result'])
      for (const l of ['th', 'en'])
        need(c[k][l].trim().length >= 40, `${c.id}.${k}.${l} shorter than 40 chars`);
    if (c.id === 'erp' || c.id === 'wallboard')
      need(c.links && /^https:\/\/www\.figma\.com\//.test(c.links.figma || ''), `${c.id} needs a figma link`);
  }
});

const PDFS = ['pdf/Resume-TH.pdf', 'pdf/Resume-EN.pdf', 'pdf/Portfolio-TH.pdf', 'pdf/Portfolio-EN.pdf'];

run('siteStatic', () => {
  const fp = path.join(ROOT, 'index.html');
  need(fs.existsSync(fp), 'index.html missing');
  const html = fs.readFileSync(fp, 'utf8');
  const ns = html.match(/<noscript>([\s\S]*?)<\/noscript>/i);
  need(ns, 'no <noscript> block');
  for (const p of PDFS) need(ns[1].includes(`href="${p}"`), `noscript does not link ${p}`);
  const iC = html.search(/<script[^>]+src="js\/content\.js"/);
  const iR = html.search(/<script[^>]+src="js\/render\.js"/);
  need(iC >= 0, 'js/content.js not referenced');
  need(iR >= 0, 'js/render.js not referenced');
  need(iC < iR, 'js/content.js must load before js/render.js');
  need(!/<script[^>]+src=["']?(https?:)?\/\//i.test(html), 'external script URL in index.html');
  need(!/<link[^>]+href=["']?(https?:)?\/\//i.test(html), 'external <link> URL in index.html');
  need(!/@import|url\(\s*["']?(https?:)?\/\//i.test(html), 'external CSS URL in index.html');
  const css = path.join(ROOT, 'css', 'site.css');
  need(fs.existsSync(css), 'css/site.css missing');
  const cs = fs.readFileSync(css, 'utf8');
  need(!/@import|url\(\s*["']?(https?:)?\/\//i.test(cs), 'external URL in site.css');
});

run('fontsLocal', () => {
  const cs = fs.readFileSync(path.join(ROOT, 'css', 'site.css'), 'utf8');
  const urls = [...cs.matchAll(/url\(\s*["']?([^"')]+\.woff2)["']?\s*\)/g)].map((m) => m[1]);
  need(urls.length >= 2, 'expected >= 2 woff2 @font-face sources');
  for (const u of urls) {
    const fp = path.join(ROOT, 'css', u);
    need(fs.existsSync(fp), `font missing: ${u}`);
    const b = fs.readFileSync(fp);
    need(b.length > 1000 && b.subarray(0, 4).toString('latin1') === 'wOF2', `not a woff2: ${u}`);
  }
});

function fnBody(src, name) {
  const i = src.indexOf(`function ${name}(`);
  need(i >= 0, `function ${name} not found in render.js`);
  const open = src.indexOf('{', i);
  let depth = 0;
  for (let j = open; j < src.length; j++) {
    if (src[j] === '{') depth++;
    else if (src[j] === '}' && --depth === 0) return src.slice(open, j + 1);
  }
  throw new Error(`unbalanced braces in ${name}`);
}

run('printStatic', () => {
  for (const f of ['resume.html', 'portfolio.html']) {
    const fp = path.join(ROOT, f);
    need(fs.existsSync(fp), `${f} missing`);
    const html = fs.readFileSync(fp, 'utf8');
    need(/<link[^>]+href="css\/print\.css"/.test(html), `${f} does not include css/print.css`);
    const iC = html.search(/<script[^>]+src="js\/content\.js"/);
    const iR = html.search(/<script[^>]+src="js\/render\.js"/);
    need(iC >= 0 && iR >= 0 && iC < iR, `${f}: content.js must load before render.js`);
    need(!/<script[^>]+src=["']?(https?:)?\/\//i.test(html), `external script URL in ${f}`);
    need(!/<link[^>]+href=["']?(https?:)?\/\//i.test(html), `external <link> URL in ${f}`);
  }
  const css = path.join(ROOT, 'css', 'print.css');
  need(fs.existsSync(css), 'css/print.css missing');
  const cs = fs.readFileSync(css, 'utf8');
  need(!/@import|url\(\s*["']?(https?:)?\/\//i.test(cs), 'external URL in print.css');
  need(/@page\s*\{[^}]*size:\s*A4/.test(cs), 'print.css needs @page size A4');
  const src = fs.readFileSync(path.join(ROOT, 'js', 'render.js'), 'utf8');
  need(!/phone/i.test(fnBody(src, 'renderPortfolio')), 'renderPortfolio references phone');
});

function loadRender({ search = '', stored = null, storageThrows = false } = {}) {
  const store = stored == null ? {} : { lang: stored };
  const localStorage = {
    getItem(k) { if (storageThrows) throw new Error('denied'); return k in store ? store[k] : null; },
    setItem(k, v) { if (storageThrows) throw new Error('denied'); store[k] = String(v); }
  };
  const sb = {
    location: { search, pathname: '/index.html', hash: '' },
    localStorage,
    history: { replaceState() {} },
    document: { documentElement: { lang: 'th' }, getElementById: () => null }
  };
  sb.window = sb;
  const src = fs.readFileSync(path.join(ROOT, 'js', 'render.js'), 'utf8');
  vm.runInNewContext(src, sb, { filename: 'render.js' });
  return sb;
}

run('getLang', () => {
  need(fs.existsSync(path.join(ROOT, 'js', 'render.js')), 'js/render.js missing');
  const cases = [
    [{ search: '?lang=fr' }, 'th'],
    [{ search: '?lang=en' }, 'en'],
    [{ search: '?lang=th', stored: 'en' }, 'th'],
    [{ search: '' }, 'th'],
    [{ search: '', stored: 'en' }, 'en'],
    [{ search: '?lang=fr', stored: 'en' }, 'en'],
    [{ search: '', stored: 'xx' }, 'th'],
    [{ search: '?x=1&lang=en' }, 'en'],
    [{ search: '', storageThrows: true }, 'th']
  ];
  for (const [opts, want] of cases) {
    const sb = loadRender(opts);
    need(typeof sb.getLang === 'function', 'getLang not defined');
    const got = sb.getLang();
    need(got === want, `getLang(${JSON.stringify(opts)}) = ${got}, want ${want}`);
  }
  const sb = loadRender({ storageThrows: true });
  need(typeof sb.t === 'function', 't not defined');
  need(sb.t({ th: 'ก', en: 'a' }) === 'ก', 't() should use current lang');
});

if (process.argv.includes('--pdf')) {
  // Portfolio = cover + 3 cases + other works
  const PORTFOLIO_PAGES = 5;
  const RESUME_PAGES = 1;
  const pdfBytes = (f) => {
    const fp = path.join(ROOT, f);
    need(fs.existsSync(fp), `${f} missing`);
    return fs.readFileSync(fp);
  };
  // count "/Type /Page" objects but not "/Type /Pages" (Chrome writes "/Type /Page" with a space)
  const pageCount = (buf) => (buf.toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g) || []).length;

  run('pdfFilesExist', () => {
    for (const f of PDFS) {
      const b = pdfBytes(f);
      need(b.length > 10 * 1024, `${f} is only ${b.length} bytes (need > 10KB)`);
      need(b.subarray(0, 5).toString('latin1') === '%PDF-', `${f} is not a PDF`);
    }
  });
  run('pdfPageCounts', () => {
    for (const f of PDFS) {
      const want = f.includes('Resume') ? RESUME_PAGES : PORTFOLIO_PAGES;
      const got = pageCount(pdfBytes(f));
      need(got === want, `${f} has ${got} page(s), want ${want}`);
    }
  });
  run('pdfThaiFont', () => {
    for (const f of PDFS) {
      const s = pdfBytes(f).toString('latin1');
      need(/\/FontName\s*\/[A-Z]{6}\+NotoSansThai/.test(s), `${f} does not embed NotoSansThai`);
    }
  });
  run('pdfNoPhone', () => {
    for (const f of PDFS) {
      const b = pdfBytes(f);
      need(!hasNeedle(b.toString('latin1')), `phone number in raw bytes of ${f}`);
    }
    let found = 0;
    for (const f of PDFS) {
      let txt;
      try {
        txt = execFileSync('pdftotext', ['-enc', 'UTF-8', path.join(ROOT, f), '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      } catch (e) {
        console.log('note: pdftotext not available, skipping extracted-text phone scan');
        return;
      }
      found++;
      need(!hasNeedle(txt) && !hasNeedle(txt.replace(/\s+/g, '')), `phone number in extracted text of ${f}`);
    }
  });
}


let fail = 0;
for (const [n, ok, msg] of results) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${n}${ok ? '' : ' - ' + msg}`);
  if (!ok) fail++;
}
console.log(fail ? `${fail} check(s) failed` : 'all checks passed');
process.exit(fail ? 1 : 0);
