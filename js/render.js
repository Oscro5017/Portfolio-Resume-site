/* render.js — renders pages from window.CONTENT (js/content.js).
 * Plain script (no modules) so pages work from file://.
 * Sections:
 *   1. Shared helpers: language (getLang / setLang / t), escaping, UI strings
 *   2. Shared data: image captions and alt text
 *   3. Site renderer (index.html): renderSite(root)
 *   4. Print renderers: renderResume(root) (resume.html), renderPortfolio(root) (portfolio.html)
 */

/* ---------- 1. Shared helpers ---------- */

var LANGS = ['th', 'en'];
var PDF_FILES = {
  resume: { th: 'pdf/Resume-TH.pdf', en: 'pdf/Resume-EN.pdf' },
  portfolio: { th: 'pdf/Portfolio-TH.pdf', en: 'pdf/Portfolio-EN.pdf' }
};
var currentLang = null;
var langListeners = [];

function isLang(v) {
  return v === 'th' || v === 'en';
}

function readQueryLang() {
  var s = (window.location && window.location.search) || '';
  var m = /[?&]lang=([^&#]*)/.exec(s);
  if (!m) return null;
  try { return decodeURIComponent(m[1]); } catch (e) { return null; }
}

function readStoredLang() {
  try { return window.localStorage ? window.localStorage.getItem('lang') : null; }
  catch (e) { return null; }
}

/** Language order: valid ?lang=, then localStorage.lang, then 'th'. */
function getLang() {
  var q = readQueryLang();
  if (isLang(q)) return q;
  var s = readStoredLang();
  if (isLang(s)) return s;
  return 'th';
}

function currentLangOrInit() {
  if (!currentLang) currentLang = getLang();
  return currentLang;
}

/** Pick the current-language string from a {th, en} field. */
function t(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  var l = currentLangOrInit();
  return field[l] || field.th || '';
}

function urlWithLang(l) {
  var loc = window.location;
  var search = (loc.search || '').replace(/^\?/, '');
  var parts = search ? search.split('&').filter(function (p) { return p && !/^lang=/.test(p); }) : [];
  parts.push('lang=' + l);
  return (loc.pathname || '') + '?' + parts.join('&') + (loc.hash || '');
}

/** Switch language: persist, set <html lang>, update the URL, re-render. */
function setLang(l) {
  if (!isLang(l)) l = 'th';
  currentLang = l;
  try { window.localStorage.setItem('lang', l); } catch (e) { /* file:// or privacy mode */ }
  if (window.document && window.document.documentElement) window.document.documentElement.lang = l;
  try { window.history.replaceState(null, '', urlWithLang(l)); } catch (e) { /* file:// may refuse */ }
  for (var i = 0; i < langListeners.length; i++) langListeners[i](l);
}

function onLangChange(fn) {
  langListeners.push(fn);
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pdfHref(kind, l) {
  return PDF_FILES[kind][l || currentLangOrInit()];
}

var UI = {
  skip: { th: 'ข้ามไปยังเนื้อหา', en: 'Skip to content' },
  navLabel: { th: 'เมนูหลัก', en: 'Main menu' },
  navWork: { th: 'ผลงาน', en: 'Work' },
  navAbout: { th: 'เกี่ยวกับ', en: 'About' },
  navContact: { th: 'ติดต่อ', en: 'Contact' },
  langLabel: { th: 'เลือกภาษา', en: 'Choose language' },
  seeWork: { th: 'ดูผลงาน', en: 'See my work' },
  resumePdf: { th: 'Resume (PDF)', en: 'Resume (PDF)' },
  portfolioPdf: { th: 'Portfolio (PDF)', en: 'Portfolio (PDF)' },
  featured: { th: 'ผลงานเด่น', en: 'Featured work' },
  featuredLead: {
    th: 'สามงานที่เล่าตั้งแต่ปัญหา การออกแบบ การลงมือทำ จนถึงผลลัพธ์ตามจริง',
    en: 'Three projects, each told from the problem through design and build to the honest result.'
  },
  problem: { th: 'ปัญหา', en: 'Problem' },
  design: { th: 'ออกแบบ', en: 'Design' },
  build: { th: 'ลงมือทำ', en: 'Build' },
  result: { th: 'ผลลัพธ์', en: 'Result' },
  stack: { th: 'เครื่องมือที่ใช้', en: 'Stack' },
  screens: { th: 'ภาพหน้าจอ', en: 'Screens' },
  role: { th: 'บทบาท', en: 'Role' },
  github: { th: 'โค้ดบน GitHub', en: 'Code on GitHub' },
  website: { th: 'เว็บไซต์', en: 'Website' },
  figma: { th: 'ไฟล์ Figma', en: 'Figma file' },
  newTab: { th: '(เปิดในแท็บใหม่)', en: '(opens in a new tab)' },
  otherWorks: { th: 'ผลงานอื่น', en: 'Other work' },
  about: { th: 'เกี่ยวกับ', en: 'About' },
  skills: { th: 'ทักษะ', en: 'Skills' },
  education: { th: 'การศึกษา', en: 'Education' },
  lookingFor: { th: 'สิ่งที่มองหา', en: 'What I am looking for' },
  contact: { th: 'ติดต่อ', en: 'Contact' },
  contactLead: {
    th: 'ติดต่อทางอีเมลหรือ LINE ได้เลย หรือดาวน์โหลด Resume และ Portfolio ฉบับ PDF',
    en: 'Reach me by email or LINE, or download the Resume and Portfolio as PDF.'
  },
  email: { th: 'อีเมล', en: 'Email' },
  line: { th: 'LINE ID', en: 'LINE ID' },
  downloads: { th: 'ดาวน์โหลด', en: 'Downloads' },
  pdfLang: { th: 'ฉบับภาษาไทย', en: 'English version' },
  footer: { th: 'สร้างด้วย HTML, CSS และ JavaScript', en: 'Built with HTML, CSS and JavaScript' },
  pageTitle: { th: 'Portfolio', en: 'Portfolio' },
  objective: { th: 'เป้าหมาย', en: 'Objective' },
  printBtn: { th: 'พิมพ์ / บันทึกเป็น PDF', en: 'Print / Save as PDF' },
  caseOf: { th: 'ผลงานที่', en: 'Project' },
  resumeTitle: { th: 'Resume', en: 'Resume' },
  portfolioTitle: { th: 'Portfolio', en: 'Portfolio' },
  contents: { th: 'ผลงานในเล่มนี้', en: 'In this portfolio' },
  showcaseLabel: { th: 'เลือกดูผลงานเด่น', en: 'Choose a featured project' },
  viewCase: { th: 'ดูรายละเอียดผลงานนี้', en: 'Read this case study' }
};

/* ---------- 2. Shared data: image captions and alt text ---------- */

var IMAGE_META = {
  'assets/erp-01.png': {
    w: 1877, h: 991,
    kind: { th: 'แอปที่รันจริง', en: 'Running app' },
    caption: { th: 'หน้าจอจากแอปที่รันอยู่จริง · ภาพรวมฟาร์ม', en: 'Running app · Farm overview' },
    alt: {
      th: 'หน้าภาพรวมฟาร์มของแอป ERP บ้านผักสดฟาร์ม แสดงพยากรณ์อากาศ 7 วัน รอบปลูกตามระยะ งานที่ถึงกำหนด และกำไรเดือนนี้',
      en: 'Farm overview screen of the Baan Phak Sod Farm ERP app, showing a 7-day forecast, cycles by stage, tasks due and this month\'s profit'
    }
  },
  'assets/erp-02.png': {
    w: 1876, h: 989,
    kind: { th: 'แอปที่รันจริง', en: 'Running app' },
    caption: { th: 'หน้าจอจากแอปที่รันอยู่จริง · โต๊ะปลูก', en: 'Running app · Planting tables' },
    alt: {
      th: 'หน้าโต๊ะปลูกของแอป ERP แสดงจำนวนโต๊ะตามสถานะ และการ์ดแยกรายโต๊ะ',
      en: 'Planting-tables screen of the ERP app, showing table counts by status and a card for each table'
    }
  },
  'assets/wallboard-01.jpg': {
    w: 2048, h: 1152,
    kind: { th: 'เฟรม Figma', en: 'Figma frame' },
    caption: { th: 'เฟรมจาก Figma · หน้าจอ Supervisor', en: 'Figma frame · Supervisor screen' },
    alt: {
      th: 'เฟรม Figma หน้าจอ Supervisor มีการ์ดสรุปสถานะ Agent รายการ Agent พร้อมช่องค้นหา และแผงส่งข้อความ',
      en: 'Figma frame of the Supervisor screen with agent status summary cards, an agent list with search, and a send-message panel'
    }
  },
  'assets/wallboard-02.jpg': {
    w: 1152, h: 2048,
    kind: { th: 'เฟรม Figma', en: 'Figma frame' },
    caption: { th: 'เฟรมจาก Figma · หน้าจอ Agent', en: 'Figma frame · Agent screen' },
    alt: {
      th: 'เฟรม Figma หน้าจอ Agent แนวตั้ง มีปุ่มเปลี่ยนสถานะ 4 แบบ และกล่องข้อความที่แยกใหม่กับอ่านแล้ว',
      en: 'Portrait Figma frame of the Agent screen with four status buttons and a message inbox split into new and read'
    }
  },
  'assets/ar-furniture-01.png': {
    w: 2304, h: 1387,
    kind: { th: 'แอปที่รันจริง', en: 'Running app' },
    caption: { th: 'หน้าจอจากแอปจริง · หน้าแรก', en: 'Running app · Home' },
    alt: {
      th: 'หน้าแรกของแอป AR Furniture มี Budget Tracker แถบหมวดหมู่ การ์ด Try Furniture in AR และสินค้าแนะนำ',
      en: 'Home screen of the AR Furniture app with a budget tracker, category chips, a "Try Furniture in AR" card and recommended items'
    }
  },
  'assets/ar-furniture-02.png': {
    w: 2304, h: 1387,
    kind: { th: 'แอปที่รันจริง', en: 'Running app' },
    caption: { th: 'หน้าจอจากแอปจริง · Profile และ Admin Dashboard', en: 'Running app · Profile and Admin Dashboard' },
    alt: {
      th: 'หน้า Profile ของผู้ดูแลระบบ คู่กับหน้า Admin Dashboard สำหรับเพิ่ม แก้ไข และลบสินค้า',
      en: 'Admin Profile screen next to the Admin Dashboard used to add, edit and delete products'
    }
  }
};

function imageMeta(src, fallbackAlt) {
  return IMAGE_META[src] || { w: 0, h: 0, caption: null, alt: fallbackAlt || { th: '', en: '' } };
}

/* ---------- 3. Site renderer (index.html) ---------- */

function extLink(href, label, cls) {
  return '<a class="' + (cls || 'link') + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
    esc(label) + '<span class="sr-only"> ' + esc(t(UI.newTab)) + '</span></a>';
}

function figureHtml(src, fallbackAlt, opts) {
  var m = imageMeta(src, fallbackAlt);
  var ratio = m.w && m.h ? m.w / m.h : 1.6;
  var portrait = ratio < 1;
  var size = m.w ? ' width="' + m.w + '" height="' + m.h + '"' : '';
  var load = opts && opts.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
  return '<figure class="shot' + (portrait ? ' shot--portrait' : '') + '" style="--r:' + ratio.toFixed(3) + '">' +
    '<img src="' + esc(src) + '" alt="' + esc(t(m.alt)) + '"' + size + load + '>' +
    (m.caption ? '<figcaption>' + esc(t(m.caption)) + '</figcaption>' : '') +
    '</figure>';
}

/** Owner's portrait (person.photo); '' when not set. cls = CSS class, w/h = intrinsic size of the file. */
function photoHtml(p, cls) {
  if (!p || !p.photo) return '';
  return '<img class="' + cls + '" src="' + esc(p.photo) + '" alt="' + esc(t(p.photoAlt)) + '" width="443" height="465">';
}

function langToggleHtml() {
  var l = currentLangOrInit();
  var b = function (code, label, name) {
    return '<button type="button" class="lang-btn" data-lang="' + code + '" lang="' + code + '"' +
      ' aria-pressed="' + (l === code) + '" aria-label="' + name + '">' + label + '</button>';
  };
  return '<div class="lang-toggle" role="group" aria-label="' + esc(t(UI.langLabel)) + '">' +
    b('th', 'TH', 'ภาษาไทย') + b('en', 'EN', 'English') + '</div>';
}

function pdfButtonsHtml(primaryResume) {
  return '<a class="btn ' + (primaryResume ? 'btn--solid' : 'btn--ghost') + '" href="' + esc(pdfHref('resume')) + '" type="application/pdf">' +
      esc(t(UI.resumePdf)) + '</a>' +
    '<a class="btn btn--ghost" href="' + esc(pdfHref('portfolio')) + '" type="application/pdf">' + esc(t(UI.portfolioPdf)) + '</a>';
}

function headerHtml(C) {
  return '<header class="site-header">' +
    '<div class="wrap nav-row">' +
      '<a class="brand" href="#top">' + esc(t(C.person.name)) + '</a>' +
      '<nav class="nav" aria-label="' + esc(t(UI.navLabel)) + '"><ul>' +
        '<li><a href="#about">' + esc(t(UI.navAbout)) + '</a></li>' +
        '<li><a href="#work">' + esc(t(UI.navWork)) + '</a></li>' +
        '<li><a href="#other">' + esc(t(UI.otherWorks)) + '</a></li>' +
        '<li><a href="#contact">' + esc(t(UI.navContact)) + '</a></li>' +
      '</ul></nav>' +
      langToggleHtml() +
    '</div>' +
  '</header>';
}

/* Hero showcase: ARIA tabs over the featured cases (first image of each). No autoplay.
   heroIndex survives re-renders (language toggle). */
var heroIndex = 0;

function showcaseHtml(C) {
  var cases = C.cases.slice(0, 3);
  if (heroIndex >= cases.length) heroIndex = 0;
  var panels = cases.map(function (c, i) {
    var src = c.images[0];
    var m = imageMeta(src, c.title);
    var sel = i === heroIndex;
    return '<div class="sc-panel frame" role="tabpanel" id="sc-panel-' + esc(c.id) + '" aria-labelledby="sc-tab-' + esc(c.id) + '"' +
      ' data-pos="' + ((i - heroIndex + cases.length) % cases.length) + '"' + (sel ? '' : ' inert') + '>' +
      '<div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="sc-media"><img src="' + esc(src) + '" alt="' + esc(t(m.alt)) + '"' +
        (m.w ? ' width="' + m.w + '" height="' + m.h + '"' : '') + (i === 0 ? ' fetchpriority="high"' : ' decoding="async"') + '></div>' +
      '<div class="sc-cap">' +
        (m.caption ? '<p class="sc-caption">' + esc(t(m.caption)) + '</p>' : '') +
        '<a class="link sc-more" href="#case-' + esc(c.id) + '-card">' + esc(t(UI.viewCase)) + '<span aria-hidden="true">&nbsp;→</span></a>' +
      '</div>' +
    '</div>';
  }).join('');
  var tabs = cases.map(function (c, i) {
    var sel = i === heroIndex;
    var src = c.images[0];
    var m = imageMeta(src, c.title);
    return '<button type="button" class="sc-tab" role="tab" id="sc-tab-' + esc(c.id) + '" aria-controls="sc-panel-' + esc(c.id) + '"' +
      ' aria-selected="' + sel + '" tabindex="' + (sel ? '0' : '-1') + '" data-i="' + i + '"' +
      ' aria-labelledby="sc-title-' + esc(c.id) + '" aria-describedby="sc-sub-' + esc(c.id) + '">' +
      '<img class="sc-thumb" src="' + esc(src) + '" alt=""' + (m.w ? ' width="' + m.w + '" height="' + m.h + '"' : '') + ' decoding="async">' +
      '<span class="sc-tab-text">' +
        '<span class="sc-tab-title" id="sc-title-' + esc(c.id) + '">' + esc(t(c.title)) + '</span>' +
        '<span class="sc-tab-sub" id="sc-sub-' + esc(c.id) + '">' + esc(t(c.summary)) + '</span>' +
      '</span>' +
    '</button>';
  }).join('');
  return '<div class="showcase">' +
    '<div class="sc-stage">' + panels + '</div>' +
    '<div class="sc-tabs" role="tablist" aria-label="' + esc(t(UI.showcaseLabel)) + '">' + tabs + '</div>' +
  '</div>';
}

/** Select hero slide i (no re-render, so loaded images stay). */
function selectHero(root, i, focus) {
  var tabs = root.querySelectorAll('.sc-tab');
  if (!tabs.length) return;
  i = (i + tabs.length) % tabs.length;
  var was = heroIndex;
  heroIndex = i;
  for (var k = 0; k < tabs.length; k++) {
    var on = k === i;
    tabs[k].setAttribute('aria-selected', String(on));
    tabs[k].setAttribute('tabindex', on ? '0' : '-1');
    var panel = root.querySelector('#' + tabs[k].getAttribute('aria-controls'));
    if (!panel) continue;
    panel.classList.remove('is-leaving');
    panel.setAttribute('data-pos', String((k - i + tabs.length) % tabs.length));
    if (on) panel.removeAttribute('inert');
    else panel.setAttribute('inert', '');
    /* The card that was on top slides aside, then tucks in behind the others. */
    if (k === was && was !== i) {
      void panel.offsetWidth; /* restart the animation on quick repeat clicks */
      panel.classList.add('is-leaving');
    }
  }
  if (focus) tabs[i].focus();
}

function heroHtml(C) {
  var p = C.person;
  return '<section class="hero" id="top" aria-labelledby="hero-title">' +
    '<div class="wrap hero-grid">' +
      '<div class="hero-text">' +
        photoHtml(p, 'hero-photo') +
        '<p class="eyebrow">' + esc(t(p.internship)) + '</p>' +
        '<h1 id="hero-title"><span class="hero-name">' + esc(t(p.name)) + '</span>' +
          '<span class="hero-role">' + esc(t(p.headline)) + '</span></h1>' +
        '<p class="hero-goal">' + esc(t(p.goal)) + '</p>' +
        '<div class="actions">' +
          '<a class="btn btn--solid" href="#work">' + esc(t(UI.seeWork)) + '</a>' +
          pdfButtonsHtml(false) +
        '</div>' +
      '</div>' +
      showcaseHtml(C) +
    '</div>' +
  '</section>';
}

function caseHtml(c, i) {
  var n = String(i + 1).padStart ? String(i + 1).padStart(2, '0') : '0' + (i + 1);
  var parts = ['problem', 'design', 'build', 'result'];
  var links = [];
  if (c.links && c.links.figma) links.push(extLink(c.links.figma, t(UI.figma), 'btn btn--ghost btn--sm'));
  if (c.links && c.links.github) links.push(extLink(c.links.github, t(UI.github), 'btn btn--ghost btn--sm'));
  var headingId = 'case-' + esc(c.id);
  return '<article class="case" id="' + headingId + '-card" aria-labelledby="' + headingId + '">' +
    '<header class="case-head">' +
      '<p class="case-num" aria-hidden="true">' + n + '</p>' +
      '<div class="case-intro">' +
        '<h3 id="' + headingId + '">' + esc(t(c.title)) + '</h3>' +
        '<p class="case-role"><span class="label">' + esc(t(UI.role)) + '</span> ' + esc(t(c.role)) + '</p>' +
        '<p class="case-summary">' + esc(t(c.summary)) + '</p>' +
        (links.length ? '<p class="case-links">' + links.join('') + '</p>' : '') +
      '</div>' +
    '</header>' +
    '<div class="gallery" role="group" aria-label="' + esc(t(UI.screens) + ': ' + t(c.title)) + '">' +
      (c.images || []).map(function (src) { return figureHtml(src, c.title); }).join('') +
    '</div>' +
    '<ol class="story">' +
      parts.map(function (k, j) {
        return '<li class="story-step story-step--' + k + '">' +
          '<h4><span class="step-n" aria-hidden="true">' + (j + 1) + '</span>' + esc(t(UI[k])) + '</h4>' +
          '<p>' + esc(t(c[k])) + '</p></li>';
      }).join('') +
    '</ol>' +
    '<div class="chips-row"><h4 class="sr-only">' + esc(t(UI.stack)) + '</h4><ul class="chips">' +
      (c.stack || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
    '</ul></div>' +
  '</article>';
}

function workHtml(C) {
  return '<section class="section" id="work" aria-labelledby="work-title">' +
    '<div class="wrap">' +
      '<h2 id="work-title">' + esc(t(UI.featured)) + '</h2>' +
      '<p class="lead">' + esc(t(UI.featuredLead)) + '</p>' +
      '<div class="cases">' + C.cases.map(caseHtml).join('') + '</div>' +
    '</div>' +
  '</section>';
}

function otherHtml(C) {
  return '<section class="section section--tint" id="other" aria-labelledby="other-title">' +
    '<div class="wrap">' +
      '<h2 id="other-title">' + esc(t(UI.otherWorks)) + '</h2>' +
      '<ul class="others">' +
        C.otherWorks.map(function (w) {
          return '<li class="other"><h3>' + esc(w.name) + '</h3><p>' + esc(t(w.desc)) + '</p>' +
            extLink(w.url, t(UI.github), 'link') + '</li>';
        }).join('') +
      '</ul>' +
    '</div>' +
  '</section>';
}

function aboutHtml(C) {
  var e = C.education;
  return '<section class="section section--tint" id="about" aria-labelledby="about-title">' +
    '<div class="wrap">' +
      '<h2 id="about-title">' + esc(t(UI.about)) + '</h2>' +
      '<div class="about-grid">' +
        '<div class="panel panel--skills"><h3>' + esc(t(UI.skills)) + '</h3><dl class="skills">' +
          /* each group is one row: label column + chips column on a shared grid */
          C.skills.map(function (g) {
            return '<div class="skill-group"><dt>' + esc(t(g.group)) + '</dt><dd><ul class="chips">' +
              g.items.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></dd></div>';
          }).join('') +
        '</dl></div>' +
        '<div class="panel"><h3>' + esc(t(UI.education)) + '</h3>' +
          '<p class="edu-school">' + esc(t(e.school)) + '</p>' +
          '<p>' + esc(t(e.program)) + '</p><p class="muted">' + esc(t(e.year)) + ' · <strong>' + esc(t(e.gpa)) + '</strong></p></div>' +
        '<div class="panel panel--accent"><h3>' + esc(t(UI.lookingFor)) + '</h3>' +
          '<p class="strong">' + esc(t(C.person.internship)) + '</p>' +
          '<p>' + esc(t(C.person.headline)) + '</p></div>' +
      '</div>' +
    '</div>' +
  '</section>';
}

function contactHtml(C) {
  var p = C.person;
  var gh = p.github.replace(/^https?:\/\//, '');
  return '<section class="section section--contact" id="contact" aria-labelledby="contact-title">' +
    '<div class="wrap contact-grid">' +
      '<div>' +
        '<h2 id="contact-title">' + esc(t(UI.contact)) + '</h2>' +
        '<p class="lead">' + esc(t(UI.contactLead)) + '</p>' +
        '<dl class="contact-list">' +
          '<div><dt>' + esc(t(UI.email)) + '</dt><dd><a class="link" href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></dd></div>' +
          '<div><dt>' + esc(t(UI.line)) + '</dt><dd>' + esc(p.line) + '</dd></div>' +
          '<div><dt>GitHub</dt><dd>' + extLink(p.github, gh, 'link') + '</dd></div>' +
        '</dl>' +
      '</div>' +
      '<div class="downloads">' +
        '<h3>' + esc(t(UI.downloads)) + ' <span class="muted">· ' + esc(t(UI.pdfLang)) + '</span></h3>' +
        '<div class="actions">' + pdfButtonsHtml(true) + '</div>' +
      '</div>' +
    '</div>' +
  '</section>';
}

function footerHtml(C) {
  return '<footer class="site-footer"><div class="wrap">' +
    '<p>© ' + esc(t(C.person.name)) + ' · ' + esc(t(UI.footer)) + '</p>' +
  '</div></footer>';
}

var siteRoot = null;

/** Render the one-page site into root. Safe to call again (re-renders in place). */
function renderSite(root) {
  var C = window.CONTENT;
  if (!root || !C) return;
  var l = currentLangOrInit();
  var doc = window.document;
  doc.documentElement.lang = l;
  doc.title = t(C.person.name) + ' · ' + t(C.person.headline);
  var desc = doc.querySelector && doc.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t(C.person.goal));
  var skip = doc.querySelector && doc.querySelector('.skip-link');
  if (skip) skip.textContent = t(UI.skip);

  root.innerHTML = headerHtml(C) +
    '<main id="main" tabindex="-1">' + heroHtml(C) + aboutHtml(C) + workHtml(C) + otherHtml(C) + contactHtml(C) + '</main>' +
    footerHtml(C);

  if (!siteRoot) {
    siteRoot = root;
    root.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('.lang-btn') : null;
      if (!btn) return;
      var next = btn.getAttribute('data-lang');
      if (next === currentLangOrInit()) return;
      setLang(next);
    });
    root.addEventListener('click', function (ev) {
      var tab = ev.target && ev.target.closest ? ev.target.closest('.sc-tab') : null;
      if (tab) selectHero(siteRoot, Number(tab.getAttribute('data-i')), false);
    });
    root.addEventListener('animationend', function (ev) {
      if (ev.animationName === 'sc-deal') ev.target.classList.remove('is-leaving');
    });
    /* Swipe the top card sideways to change it (touch screens). */
    var startX = null;
    root.addEventListener('touchstart', function (ev) {
      startX = ev.target.closest && ev.target.closest('.sc-stage') ? ev.touches[0].clientX : null;
    }, { passive: true });
    root.addEventListener('touchend', function (ev) {
      if (startX === null) return;
      var dx = ev.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) selectHero(siteRoot, heroIndex + (dx < 0 ? 1 : -1), false);
    }, { passive: true });
    root.addEventListener('keydown', function (ev) {
      var tab = ev.target && ev.target.closest ? ev.target.closest('.sc-tab') : null;
      if (!tab) return;
      var n = siteRoot.querySelectorAll('.sc-tab').length;
      var i = Number(tab.getAttribute('data-i'));
      var next = null;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = i + 1;
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = i - 1;
      else if (ev.key === 'Home') next = 0;
      else if (ev.key === 'End') next = n - 1;
      if (next === null) return;
      ev.preventDefault();
      selectHero(siteRoot, next, true);
    });
    onLangChange(function (next) {
      renderSite(siteRoot);
      var again = siteRoot.querySelector('.lang-btn[data-lang="' + next + '"]');
      if (again) again.focus();
    });
  }
}

/* ---------- 4. Print renderers (resume.html, portfolio.html) ---------- */

/** Visible link text: no protocol; Figma links trimmed to the file key. */
function shortUrl(u) {
  var s = String(u || '').replace(/^https?:\/\//, '').replace(/[?#].*$/, '');
  var m = /^(www\.)?figma\.com\/design\/([^\/]+)/.exec(s);
  if (m) return 'figma.com/design/' + m[2];
  return s.replace(/\/$/, '');
}

function printLink(href, extraCls) {
  return '<a class="ulink' + (extraCls ? ' ' + extraCls : '') + '" href="' + esc(href) + '">' + esc(shortUrl(href)) + '</a>';
}

function printBar(page) {
  var l = currentLangOrInit();
  var other = l === 'th' ? 'en' : 'th';
  return '<div class="screen-bar no-print">' +
    '<a href="' + page + '?lang=' + other + '" lang="' + other + '">' + (other === 'th' ? 'ภาษาไทย' : 'English') + '</a>' +
    '<button type="button" class="print-btn">' + esc(t(UI.printBtn)) + '</button></div>';
}

function bindPrintBar(root) {
  var b = root.querySelector && root.querySelector('.print-btn');
  if (b) b.addEventListener('click', function () { window.print(); });
}

function contactItem(label, valueHtml) {
  return '<li><span class="k">' + esc(label) + '</span> ' + valueHtml + '</li>';
}

function resumeCaseHtml(c) {
  var links = [];
  if (c.links && c.links.figma) links.push('Figma ' + printLink(c.links.figma));
  if (c.links && c.links.github) links.push('GitHub ' + printLink(c.links.github));
  return '<li class="r-case">' +
    '<h3>' + esc(t(c.title)) + '</h3>' +
    '<p class="r-meta"><span class="k">' + esc(t(UI.role)) + '</span> ' + esc(t(c.role)) + '</p>' +
    '<p>' + esc(t(c.summary)) + ' ' + esc(t(c.result)) + '</p>' +
    '<p class="r-meta"><span class="k">' + esc(t(UI.stack)) + '</span> ' + esc((c.stack || []).join(' · ')) + '</p>' +
    '<p class="r-meta">' + links.join(' <span class="sep">|</span> ') + '</p>' +
    '</li>';
}

/** Render the one-page A4 resume into root. */
function renderResume(root) {
  var C = window.CONTENT;
  if (!root || !C) return;
  var l = currentLangOrInit();
  var p = C.person;
  var doc = window.document;
  doc.documentElement.lang = l;
  doc.title = t(p.name) + ' · ' + t(UI.resumeTitle);
  var e = C.education;
  root.innerHTML = printBar('resume.html') +
    '<div class="sheet resume">' +
      '<header class="r-head">' +
        photoHtml(p, 'r-photo') +
        '<div class="r-id">' +
        '<h1>' + esc(t(p.name)) + '</h1>' +
        '<p class="r-headline">' + esc(t(p.headline)) + '</p>' +
        '<ul class="r-contact">' +
          contactItem(t(UI.email), esc(p.email)) +
          contactItem(t(UI.line), esc(p.line)) +
          contactItem('GitHub', printLink(p.github)) +
          contactItem(t(UI.website), printLink(p.siteUrl)) +
        '</ul>' +
        '</div>' +
      '</header>' +
      '<section class="r-sec"><h2>' + esc(t(UI.objective)) + '</h2>' +
        '<p>' + esc(t(p.goal)) + '</p>' +
        '<p class="r-strong">' + esc(t(p.internship)) + '</p></section>' +
      '<section class="r-sec"><h2>' + esc(t(UI.featured)) + '</h2>' +
        '<ul class="r-cases">' + C.cases.map(resumeCaseHtml).join('') + '</ul></section>' +
      '<section class="r-sec"><h2>' + esc(t(UI.skills)) + '</h2>' +
        '<ul class="r-skills">' + C.skills.map(function (g) {
          return '<li><span class="k">' + esc(t(g.group)) + '</span> ' + esc(g.items.join(', ')) + '</li>';
        }).join('') + '</ul></section>' +
      '<section class="r-sec"><h2>' + esc(t(UI.education)) + '</h2>' +
        '<p><strong>' + esc(t(e.school)) + '</strong> · ' + esc(t(e.program)) + ' · ' + esc(t(e.year)) + ' · <strong>' + esc(t(e.gpa)) + '</strong></p></section>' +
      '<section class="r-sec"><h2>' + esc(t(UI.otherWorks)) + '</h2>' +
        '<p>' + C.otherWorks.map(function (w) { return esc(w.name); }).join(' · ') +
        ' <span class="r-meta">(' + esc(shortUrl(p.github)) + ')</span></p></section>' +
    '</div>';
  bindPrintBar(root);
}

function printFigureHtml(src, fallbackAlt) {
  var m = imageMeta(src, fallbackAlt);
  var ratio = m.w && m.h ? m.w / m.h : 1.6;
  var size = m.w ? ' width="' + m.w + '" height="' + m.h + '"' : '';
  return '<figure class="p-shot" style="--r:' + ratio.toFixed(3) + '">' +
    '<img src="' + esc(src) + '" alt="' + esc(t(m.alt)) + '"' + size + '>' +
    (m.caption ? '<figcaption>' + esc(t(m.caption)) + '</figcaption>' : '') +
    '</figure>';
}

/** Cover: the first screen of each featured case, the lead project large and the rest side by side. */
function coverShotsHtml(C) {
  return '<div class="p-shots">' + C.cases.map(function (c, i) {
    var src = c.images[0];
    var m = imageMeta(src, c.title);
    return '<figure class="p-hero' + (i === 0 ? ' p-hero--lead' : '') + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(t(m.alt)) + '">' +
      '<figcaption><b>' + (i + 1) + '. ' + esc(t(c.title)) + '</b>' + (m.kind ? ' · ' + esc(t(m.kind)) : '') + '</figcaption>' +
    '</figure>';
  }).join('') + '</div>';
}

function portfolioCaseHtml(c, i) {
  var links = [];
  if (c.links && c.links.figma) links.push(t(UI.figma) + ' ' + printLink(c.links.figma));
  if (c.links && c.links.github) links.push(t(UI.github) + ' ' + printLink(c.links.github));
  var shots = (c.images || []).map(function (src) {
    var m = imageMeta(src, c.title);
    var portrait = m.w && m.h && m.w < m.h;
    return '<figure class="p-shot' + (portrait ? ' p-shot--portrait' : '') + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(t(m.alt)) + '">' +
      (m.caption ? '<figcaption>' + esc(t(m.caption)) + '</figcaption>' : '') +
    '</figure>';
  });
  return '<section class="sheet p-case">' +
    '<header class="p-case-head">' +
      '<p class="p-num">' + esc(t(UI.caseOf)) + ' ' + (i + 1) + '</p>' +
      '<h2>' + esc(t(c.title)) + '</h2>' +
      '<p class="p-role">' + esc(t(c.role)) + '</p>' +
      '<p class="p-links">' + links.join(' <span class="sep">|</span> ') + '</p>' +
    '</header>' +
    (shots[0] || '') +
    '<div class="p-story">' + ['problem', 'design', 'result'].map(function (k) {
      return '<div class="p-step"><h3>' + esc(t(UI[k])) + '</h3><p>' + esc(t(c.brief[k])) + '</p></div>';
    }).join('') + '</div>' +
    shots.slice(1).join('') +
    '<p class="p-stack"><span class="k">' + esc(t(UI.stack)) + '</span> ' + esc((c.stack || []).join(' · ')) + '</p>' +
  '</section>';
}

/** Render the multi-page A4 portfolio (cover, one page per case, other works). Contains no phone number. */
function renderPortfolio(root) {
  var C = window.CONTENT;
  if (!root || !C) return;
  var l = currentLangOrInit();
  var p = C.person;
  var doc = window.document;
  doc.documentElement.lang = l;
  doc.title = t(p.name) + ' · ' + t(UI.portfolioTitle);
  var cover = '<section class="sheet p-cover">' +
    '<div class="p-cover-top">' +
    '<div class="p-cover-id">' +
    '<p class="p-kicker">' + esc(t(UI.portfolioTitle)) + '</p>' +
    '<h1>' + esc(t(p.name)) + '</h1>' +
    '<p class="p-headline">' + esc(t(p.headline)) + '</p>' +
    '<p class="p-goal">' + esc(t(p.goal)) + '</p>' +
    '<p class="r-strong">' + esc(t(p.internship)) + '</p>' +
    '<ul class="r-contact p-contact">' +
      contactItem(t(UI.email), esc(p.email)) +
      contactItem(t(UI.line), esc(p.line)) +
      contactItem('GitHub', printLink(p.github)) +
          contactItem(t(UI.website), printLink(p.siteUrl)) +
    '</ul>' +
    '</div>' + photoHtml(p, 'p-photo') +
    '</div>' +
    coverShotsHtml(C) +
  '</section>';
  var others = '<section class="sheet p-others">' +
    '<h2>' + esc(t(UI.otherWorks)) + '</h2>' +
    '<ul class="p-other-list">' + C.otherWorks.map(function (w) {
      return '<li><h3>' + esc(w.name) + '</h3><p>' + esc(t(w.desc)) + '</p><p class="r-meta">' + printLink(w.url) + '</p></li>';
    }).join('') + '</ul>' +
    '<div class="p-end"><h2>' + esc(t(UI.skills)) + '</h2>' +
      '<dl class="p-skills">' + C.skills.map(function (g) {
        return '<div><dt>' + esc(t(g.group)) + '</dt><dd>' + esc(g.items.join(' · ')) + '</dd></div>';
      }).join('') + '</dl></div>' +
    '<div class="p-end"><h2>' + esc(t(UI.education)) + '</h2>' +
      '<p class="p-school">' + esc(t(C.education.school)) + '</p>' +
      '<p>' + esc(t(C.education.program)) + '</p>' +
      '<p>' + esc(t(C.education.year)) + ' · <strong>' + esc(t(C.education.gpa)) + '</strong></p></div>' +
    '<p class="p-bye"><strong>' + esc(l === 'th' ? 'ขอบคุณที่สนใจครับ' : 'Thank you for reading') + '</strong> · ' + esc(p.email) + '</p>' +
  '</section>';
  root.innerHTML = printBar('portfolio.html') + cover + C.cases.map(portfolioCaseHtml).join('') + others;
  bindPrintBar(root);
}
