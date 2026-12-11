# Portfolio and Resume site (Thai / English)

สรุปภาษาไทย: โฟลเดอร์นี้คือเว็บไซต์พอร์ตโฟลิโอและเรซูเม่สองภาษา (ไฟล์ `index.html`) พร้อม PDF 4 ไฟล์ แก้เนื้อหาที่ `js/content.js` แล้วต้องรัน `node scripts/make-pdf.mjs` และ `node scripts/check.mjs --pdf` เอง เพราะ PDF ไม่อัปเดตอัตโนมัติ จากนั้นนำเนื้อหาในโฟลเดอร์ `site/` ไปเป็นรากของรีโป GitHub ใหม่เพื่อเปิด GitHub Pages (ขั้นตอน deploy ทำโดยเจ้าของเว็บไซต์)

A static, dependency-free bilingual site: `index.html` (one-page site), `resume.html` and `portfolio.html` (print views), and four generated PDFs in `pdf/`.

## Edit the content

All text lives in `js/content.js` (`window.CONTENT`); every string has a `th` and an `en` version. Edit it, then reload `index.html`. Images are in `assets/` (new images also need an entry in `IMAGE_META` in `js/render.js`).

**After editing content you must run `node scripts/make-pdf.mjs` and then `node scripts/check.mjs --pdf`.** The four PDFs in `pdf/` are NOT updated automatically, and only `--pdf` confirms the Resume is still exactly 1 page.

- Featured-work order: the order of `cases` in `js/content.js` (currently ERP, Flutter AR-Furniture, Agent Wallboard; chosen by the owner on 2026-12-11). It drives the site, the hero showcase, the Resume and the Portfolio. The `threeCasesInOrder` check in `scripts/check.mjs` pins the ids `erp,ar-furniture,wallboard`; update it if you reorder.
- Internship dates: change `person.internship` (both `th` and `en`) in `js/content.js`, AND update the date strings hard-coded in the `internshipDates` check in `scripts/check.mjs` (lines 85-86: `May 2027`, `Mar 2028`, `พ.ค. 2570`, `มี.ค. 2571`), otherwise `node scripts/check.mjs` fails. Then run `node scripts/check.mjs` and `node scripts/make-pdf.mjs`.
- No phone number: the site and the four PDFs intentionally contain no phone number (contact is email and LINE ID only, plus GitHub). The `noPhoneAnywhere` check in `scripts/check.mjs` scans every text file in this folder (and, with `--pdf`, the PDFs) and fails if a phone number appears.

## Regenerate the PDFs and check

Run from this folder (needs Node.js and Google Chrome or Microsoft Edge; if neither is found automatically, set the `CHROME_PATH` environment variable to the browser executable):

```
node scripts/make-pdf.mjs
node scripts/check.mjs --pdf
```

`node scripts/check.mjs` without `--pdf` runs only the static checks.

To preview locally, serve this folder, for example `python -m http.server 8765 --bind 127.0.0.1`, and open `http://127.0.0.1:8765/index.html?lang=th` (or `?lang=en`).

## Deploy to GitHub Pages

Deploy steps are done by the site owner.

1. Create a NEW GitHub repository. To get the URL `https://oscro5017.github.io`, the repo must be named exactly `Oscro5017.github.io`.
2. Copy the contents of this `site/` folder to be the root of that repo, so `index.html` sits at the top level, then commit and push.
3. In the repo: Settings > Pages > Deploy from branch, `main`, `/ (root)`.

Do NOT copy `.superpowers/` or `.claude/` (they sit above `site/` and are not part of the site).

## Before you send applications

- Open both Figma links in a logged-out or private window; each file must be set to "Anyone with the link can view", otherwise recruiters see an access request page.
- Open the deployed site on a phone.
- Confirm the ERP screenshots contain test data and not real farm or customer records.
- Your photo is `assets/profile.jpg` (shown on the site About section, Resume header and Portfolio cover). To remove it, delete the `photo` and `photoAlt` lines in `js/content.js`, delete the file, and remove the photo markup in `js/render.js` (`photoHtml`); then regenerate the PDFs.
- Regenerate the PDFs after any edit (`node scripts/make-pdf.mjs`, then `node scripts/check.mjs --pdf`).
- After deploying, you can add the website URL to the PDFs: `person.siteUrl` in `js/content.js` is already set but unused. Showing it on the Resume or Portfolio means adding a contact line in `js/render.js`, which is a code change.
