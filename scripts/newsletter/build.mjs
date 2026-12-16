// Builds the "Claude This Week" files from an English issue in
// scripts/newsletter/issues/<id>.json.
//
//   node scripts/newsletter/build.mjs 2026-w48
//
// Writes:
//   client/public/newsletter/claude-this-week-<id>.pdf   download on mrsobhani.uk/newsletter/
//   client/src/data/newsletterIssues.ts                  issue list for the page (rebuilt from every issue file)
//   newsletter-out/claude-this-week-<id>-carousel.pdf    LinkedIn document post (1080 x 1350), also copied to
//                                                        client/public/newsletter/ so Upload-Post can fetch it
//   newsletter-out/claude-this-week-<id>-slide-NN.png    slide previews
//   newsletter-out/claude-this-week-<id>-linkedin.txt    LinkedIn post text
//
// Needs Playwright with Chromium. Fonts are bundled in ./fonts (SIL Open Font License).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, "../..");
const SITE = "https://mrsobhani.uk";
const LINKEDIN = "https://www.linkedin.com/in/mori-sobhani/";
// Colour themes. An issue picks one with "theme"; issues without it keep the original navy look.
// "claude" uses the Claude palette and the Claude symbol (assets/claude-symbol.png).
const THEMES = {
  default: {
    navy: "#13377a", yellow: "#ffc21f", bg: "#eef1f7", ink: "#152139", mute: "#5c6782", rule: "#dde3ee", coral: "#ff8a5c",
    soft: "#dfe7f6", soft2: "#c9d6ef", line: "rgba(255,194,31,.55)",
    tagline: "New Claude features for marketers, from the past week's videos",
    about: "Claude This Week is a free weekly roundup of new Claude features and what they mean for Google Ads, Meta Ads, SEO, GA4, content and social media.",
    symbol: false,
  },
  claude: {
    navy: "#141413", yellow: "#D97757", bg: "#F4F3EE", ink: "#141413", mute: "#6f6c64", rule: "#e2dfd5", coral: "#B1ADA1",
    soft: "#e9e6dc", soft2: "#c9c5b9", line: "rgba(217,119,87,.6)",
    tagline: "What's new in Claude for e-commerce and paid media",
    about: "Claude This Week is a free weekly note on what's new in Claude for e-commerce and paid media: Google Ads, Meta Ads, Shopping, marketplaces and measurement.",
    symbol: true,
  },
};
const DISCLAIMER = "Independent newsletter. Not affiliated with or endorsed by Anthropic. Claude is a trademark of Anthropic.";
let C = THEMES.default;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const id = process.argv[2];
if (!/^\d{4}-w\d{2}$/.test(id || "")) {
  console.error("Usage: node scripts/newsletter/build.mjs <id>, for example 2026-w48");
  process.exit(1);
}
const issueFile = path.join(HERE, "issues", `${id}.json`);
const issue = JSON.parse(fs.readFileSync(issueFile, "utf8"));
check(issue);
C = THEMES[issue.theme || "default"] || THEMES.default;
const SYMBOL = C.symbol ? dataUri(path.join(HERE, "assets", "claude-symbol.png"), "image/png") : "";

const pdfName = `claude-this-week-${id}.pdf`;
const pdfPath = path.join(ROOT, "client/public/newsletter", pdfName);
const outDir = path.join(ROOT, "newsletter-out");
fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(newsletterHtml(issue), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;padding:0 15mm;display:flex;justify-content:space-between;font:7.5px Helvetica,Arial,sans-serif;color:${C.mute}"><span>Claude This Week, Issue ${issue.no}</span><span>mrsobhani.uk/newsletter</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    margin: { top: "16mm", bottom: "18mm", left: "15mm", right: "15mm" },
  });
  await page.close();

  if (issue.carousel) {
    const slides = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    await slides.setContent(carouselHtml(issue), { waitUntil: "load" });
    await slides.evaluate(() => document.fonts.ready);
    const carouselPath = path.join(outDir, `claude-this-week-${id}-carousel.pdf`);
    await slides.pdf({ path: carouselPath, width: "1080px", height: "1350px", printBackground: true, margin: { top: "0", bottom: "0", left: "0", right: "0" } });
    // Also published on the site, so Upload-Post can fetch it from a public URL for the LinkedIn post.
    fs.copyFileSync(carouselPath, path.join(ROOT, "client/public/newsletter", `claude-this-week-${id}-carousel.pdf`));
    const els = await slides.$$(".slide");
    for (let i = 0; i < els.length; i++) {
      await els[i].screenshot({ path: path.join(outDir, `claude-this-week-${id}-slide-${String(i + 1).padStart(2, "0")}.png`) });
    }
    await slides.close();
    console.log(`Carousel: ${path.relative(ROOT, carouselPath)} (${els.length} slides)`);
  }
} finally {
  await browser.close();
}

if (issue.post) {
  const postPath = path.join(outDir, `claude-this-week-${id}-linkedin.txt`);
  fs.writeFileSync(postPath, issue.post.trim() + "\n");
  console.log(`LinkedIn post: ${path.relative(ROOT, postPath)}`);
}

writeIssueList();
const bytes = fs.statSync(pdfPath).size;
console.log(`Newsletter PDF: ${path.relative(ROOT, pdfPath)} (${countPages(pdfPath)} pages, ${Math.round(bytes / 1024)} KB)`);

// ---------------------------------------------------------------------------

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const name of ["playwright", "/opt/npm-tools/node_modules/playwright"]) {
    try {
      return req(name);
    } catch {}
  }
  throw new Error("Playwright isn't installed. Run: npm i -g playwright && npx playwright install chromium");
}

function check(i) {
  const need = ["id", "no", "from", "to", "headline", "dek", "tldr", "map", "sections"];
  if (i.theme && !THEMES[i.theme]) throw new Error(`Unknown theme "${i.theme}"`);
  for (const k of need) if (i[k] == null) throw new Error(`Issue is missing "${k}"`);
  if (i.id !== id) throw new Error(`Issue id ${i.id} doesn't match ${id}`);
  const ids = new Set(i.sections.map(s => s.id));
  for (const r of i.map.rows) if (!ids.has(r.s)) throw new Error(`Map row "${r.t}" points to missing section "${r.s}"`);
  for (const s of i.sections) for (const x of [...(s.videos || []), ...(s.links || [])]) if (!/^https:\/\//.test(x.u)) throw new Error(`Bad link: ${x.u}`);
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function md(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
}
function plain(s) {
  return String(s ?? "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
}
function day(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
  return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : null;
}
function range(a, b) {
  const x = day(a), z = day(b);
  if (x.y !== z.y) return `${x.d} ${MONTHS[x.m]} ${x.y} – ${z.d} ${MONTHS[z.m]} ${z.y}`;
  if (x.m !== z.m) return `${x.d} ${MONTHS[x.m]} – ${z.d} ${MONTHS[z.m]} ${z.y}`;
  return `${x.d}–${z.d} ${MONTHS[z.m]} ${z.y}`;
}
function shortDate(s) {
  const x = day(s);
  return x ? `${x.d} ${MONTHS[x.m].slice(0, 3)}` : "This week";
}
function dataUri(file, type) {
  return `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
}
function fonts() {
  const f = (file, family, weight) => `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;src:url(${dataUri(path.join(HERE, "fonts", file), "font/woff2")}) format("woff2")}`;
  return [
    f("nunito-latin-600-normal.woff2", "Nunito", 600),
    f("nunito-latin-700-normal.woff2", "Nunito", 700),
    f("nunito-latin-800-normal.woff2", "Nunito", 800),
    f("lato-latin-400-normal.woff2", "Lato", 400),
    f("lato-latin-700-normal.woff2", "Lato", 700),
  ].join("\n");
}
function levels(row, n) {
  return Array.from({ length: n }, (_, k) => (row.v[k] === 2 ? 2 : row.v[k] === 1 ? 1 : 0));
}

function newsletterHtml(i) {
  const areas = i.map.areas;
  const mapRows = i.map.rows
    .map(r => {
      const v = levels(r, areas.length);
      const z = v.every(x => !x);
      return `<tr class="${z ? "z" : ""}${r.rumour ? " ru" : ""}"><td class="l">${md(r.t)}${r.rumour ? '<span class="tag">Rumour</span>' : ""}</td>${v.map(x => `<td class="c">${x ? `<span class="dot d${x}"></span>` : ""}</td>`).join("")}</tr>`;
    })
    .join("");
  const video = v => `<li><time>${esc(shortDate(v.d))}</time><div><a href="${esc(v.u)}">${esc(v.t)}</a><p>${esc([v.ch || (v.official ? "Claude, official" : "YouTube"), v.len].filter(Boolean).join(", "))}${v.n ? ` – ${md(v.n)}` : ""}</p></div></li>`;
  const link = l => `<li><time>Read</time><div><a href="${esc(l.u)}">${esc(l.t)}</a><p>${esc(l.src)}${l.n ? ` – ${md(l.n)}` : ""}</p></div></li>`;
  const sections = i.sections
    .map(s => {
      const watch = [...(s.videos || []).map(video), ...(s.links || []).map(link)].join("");
      return `<section class="sec"><h2>${md(s.title)}</h2><ul class="pts">${s.points.map(p => `<li>${md(p)}</li>`).join("")}</ul>${watch ? `<div class="watch"><h3>Watch and read</h3><ul class="vl">${watch}</ul></div>` : ""}</section>`;
    })
    .join("");
  const quiz = (i.quiz || []).length
    ? `<section class="box qz"><h2>Quick check</h2><dl>${i.quiz.map(q => `<dt>${md(q.q)}</dt><dd>${md(q.a)}</dd>`).join("")}</dl></section>`
    : "";
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Claude This Week, Issue ${i.no}</title><style>
${fonts()}
*{box-sizing:border-box}
body{margin:0;font:10.5pt/1.55 Lato,Arial,sans-serif;color:${C.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:Nunito,Arial,sans-serif}
a{color:${C.navy}}
strong{color:${C.navy}}
code{font:8.5pt ui-monospace,Menlo,Consolas,monospace;background:${C.bg};padding:0 4px;border-radius:4px}
.cover{background:${C.navy};color:#fff;border-radius:18px;padding:22px 26px 26px}
.ct{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.nm{font:800 15pt/1.2 Nunito,Arial,sans-serif;margin:0}
.nm small{display:block;font:400 9pt/1.4 Lato,Arial,sans-serif;color:${C.soft2};margin-top:3px}
.nm{display:flex;align-items:center;gap:10px}
.nm img{width:34px;height:34px}
.is{text-align:right;font-size:9pt;line-height:1.45;color:${C.soft2};margin:0}
.disc{font-size:8pt;color:${C.mute};margin:6px 0 0}
.is b{display:block;color:${C.yellow};font:800 11pt/1.3 Nunito,Arial,sans-serif}
.cover h1{font-weight:800;font-size:26pt;line-height:1.1;margin:20px 0 8px;letter-spacing:-.01em}
.dek{font-size:11.5pt;line-height:1.5;color:${C.soft};margin:0}
.box{border:1px solid ${C.rule};border-radius:14px;padding:14px 18px;margin-top:14px;break-inside:avoid}
.box h2{font-size:12pt;margin:0 0 6px;color:${C.navy}}
.tl{margin:0;padding:0;list-style:none}
.tl li{padding:6px 0 6px 20px;border-top:1px solid #e9edf4;position:relative}
.tl li:first-child{border-top:0}
.tl li::before{content:"";position:absolute;left:2px;top:12.5px;width:8px;height:8px;border-radius:2px;background:${C.yellow}}
.map table{width:100%;border-collapse:collapse}
.map th{font:700 8pt/1.2 Nunito,Arial,sans-serif;color:${C.mute};padding:0 2px 6px;text-align:center;vertical-align:bottom;width:11%}
.map th:first-child{width:auto}
.map td{border-top:1px solid #e9edf4;height:25px;text-align:center;position:relative;font-size:9.5pt}
.map td.l{text-align:left;font-weight:700;padding-right:8px}
.map td.c::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:1.5px solid #c4cee2}
.map tr.z td.c::before{border-top-style:dashed}
.map tr.ru td.c::before{border-top:1.5px dashed ${C.coral}}
.dot{position:relative;display:inline-block;border-radius:50%;vertical-align:middle}
.d1{width:7px;height:7px;background:${C.navy}}
.d2{width:15px;height:15px;background:${C.yellow};box-shadow:0 0 0 2px ${C.navy}}
.tag{font:700 7.5pt Lato,Arial,sans-serif;background:${C.coral};color:${C.ink};border-radius:99px;padding:1px 6px;margin-left:6px;vertical-align:1px}
.key{font-size:8.5pt;color:${C.mute};margin:8px 0 0}
.sec{margin-top:20px}
.sec h2{font-size:14.5pt;line-height:1.25;color:${C.navy};margin:0 0 6px;break-after:avoid}
.pts{margin:0 0 6px;padding-left:16px}
.pts li{margin:0 0 5px}
.pts li::marker{color:${C.navy}}
.watch h3{font:700 8.5pt/1.3 Nunito,Arial,sans-serif;color:${C.mute};margin:8px 0 2px;break-after:avoid}
.vl{list-style:none;margin:0;padding:0}
.vl li{display:grid;grid-template-columns:58px 1fr;gap:10px;padding:6px 0;border-top:1px solid #e9edf4;break-inside:avoid}
.vl time{font:700 8.5pt/1.5 Nunito,Arial,sans-serif;color:${C.navy};white-space:nowrap}
.vl a{font-weight:700;text-decoration:none}
.vl p{margin:1px 0 0;font-size:9pt;line-height:1.45;color:${C.mute}}
.qz dl{margin:0}
.qz dt{font-weight:700;margin-top:8px}
.qz dt:first-child{margin-top:0}
.qz dd{margin:2px 0 0;color:#3d4a66}
.about{background:${C.yellow};border-radius:14px;padding:14px 18px;margin-top:18px;break-inside:avoid;font-size:10pt}
.about h2{font-size:12pt;margin:0 0 4px;color:${C.navy}}
.about p{margin:0 0 4px}
.about a{font-weight:700}
</style></head><body>
<header class="cover">
  <div class="ct"><p class="nm">${SYMBOL ? `<img src="${SYMBOL}" alt="">` : ""}<span>Claude This Week<small>${esc(C.tagline)}</small></span></p><p class="is"><b>Issue ${i.no}</b>${esc(range(i.from, i.to))}</p></div>
  <h1>${md(i.headline)}</h1>
  <p class="dek">${md(i.dek)}</p>
</header>
<section class="box"><h2>The week in one minute</h2><ul class="tl">${i.tldr.map(t => `<li>${md(t)}</li>`).join("")}</ul></section>
<section class="box map"><h2>Which update touches which channel</h2><table><thead><tr><th></th>${areas.map(a => `<th>${esc(a.t)}</th>`).join("")}</tr></thead><tbody>${mapRows}</tbody></table><p class="key">Large dot: directly useful. Small dot: helpful. Dashed line: not relevant to marketing for now.</p></section>
${sections}
${quiz}
<section class="about"><h2>About this newsletter</h2><p>${esc(C.about)} It's put together by Mori Sobhani, a Digital Marketing Manager in the UK specialising in e-commerce, Google Ads and Meta Ads, with research and drafting help from Claude.</p><p>Every issue: <a href="${SITE}/newsletter/">mrsobhani.uk/newsletter</a>. Follow on LinkedIn: <a href="${LINKEDIN}">linkedin.com/in/mori-sobhani</a></p>${SYMBOL ? `<p class="disc">${DISCLAIMER}</p>` : ""}</section>
</body></html>`;
}

function carouselHtml(i) {
  const k = i.carousel;
  const logo = dataUri(path.join(ROOT, "client/public/images/logo-192.png"), "image/png");
  const areas = i.map.areas;
  const all = [{ type: "cover" }, ...k.slides, { type: "cta" }];
  const N = all.length;
  const head = (n, dark) => `<div class="top"><span class="brand">${SYMBOL ? `<img src="${SYMBOL}" alt="">` : ""}Claude This Week</span><span class="count">${n} / ${N}</span></div>`;
  const note = esc(k.cta.note || "Link in the post. A new issue every week: follow me so you don't miss the next one.");
  const disc = SYMBOL ? `<p class="disc">${DISCLAIMER}</p>` : "";
  const foot = (dark, swipe) => `<div class="foot"><span class="me"><img src="${logo}" alt=""><span><b>Mori Sobhani</b>mrsobhani.uk</span></span>${swipe ? '<span class="swipe">Swipe <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden="true"><path d="M2 12h38M30 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : ""}</div>`;
  const route = (big) => {
    const rows = i.map.rows;
    return `<div class="route${big ? " big" : ""}">${big ? `<div class="rh"><span></span>${areas.map(a => `<span>${esc(a.t)}</span>`).join("")}</div>` : ""}${rows
      .map(r => {
        const v = levels(r, areas.length);
        const z = v.every(x => !x);
        return `<div class="rr${z ? " z" : ""}${r.rumour ? " ru" : ""}">${big ? `<span class="rl">${md(r.t)}${r.rumour ? '<em>Rumour</em>' : ""}</span>` : ""}${v.map(x => `<span class="rc">${x ? `<i class="s${x}"></i>` : ""}</span>`).join("")}</div>`;
      })
      .join("")}</div>`;
  };
  const slide = (s, n) => {
    if (s.type === "cover")
      return `<section class="slide navy">${head(n, true)}${SYMBOL ? `<img class="big-sym" src="${SYMBOL}" alt="">` : ""}<div class="body"><p class="chip">Issue ${i.no}, ${esc(range(i.from, i.to))}</p><h1>${md(k.cover.title)}</h1><p class="sub">${md(k.cover.sub)}</p></div>${route(false)}${foot(true, true)}</section>`;
    if (s.type === "cta")
      return `<section class="slide yellow">${head(n)}<div class="body"><h1>${md(k.cta.title)}</h1><p class="sub">${md(k.cta.sub)}</p><p class="url">${esc(k.cta.url)}</p><p class="note">${note}</p>${disc}</div>${foot(false, false)}</section>`;
    if (s.type === "map")
      return `<section class="slide navy">${head(n, true)}<div class="body"><h2>${md(s.title)}</h2>${route(true)}<p class="key">Large dot: directly useful. Small dot: helpful. Dashed: not relevant to marketing for now.</p></div>${foot(true, false)}</section>`;
    if (s.type === "list")
      return `<section class="slide light">${head(n)}<div class="body"><h2>${md(s.title)}</h2><ol class="nums">${s.items.map(t => `<li>${md(t)}</li>`).join("")}</ol></div>${foot(false, false)}</section>`;
    return `<section class="slide white">${head(n)}<div class="body">${s.tag ? `<p class="chip">${md(s.tag)}</p>` : ""}<h2>${md(s.title)}</h2>${s.lead ? `<p class="lead">${md(s.lead)}</p>` : ""}<ul class="bul">${(s.bullets || []).map(t => `<li>${md(t)}</li>`).join("")}</ul></div>${foot(false, false)}</section>`;
  };
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>
${fonts()}
@page{size:1080px 1350px;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Lato,Arial,sans-serif;color:${C.ink};-webkit-print-color-adjust:exact;print-color-adjust:exact}
.slide{width:1080px;height:1350px;padding:76px 84px 70px;display:flex;flex-direction:column;position:relative;overflow:hidden;page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}
.navy{background:${C.navy};color:#fff}
.light{background:${C.bg}}
.white{background:#fff}
.yellow{background:${C.yellow}}
.top{display:flex;justify-content:space-between;align-items:center;font:800 30px/1 Nunito,Arial,sans-serif}
.navy .top{color:#fff}
.top .count{font:700 26px/1 Lato,Arial,sans-serif;opacity:.7}
.brand{display:flex;align-items:center;gap:14px}
.brand img{width:44px;height:44px}
.yellow .brand img{filter:brightness(0)}
.big-sym{position:absolute;right:70px;top:150px;width:230px;height:230px}
.disc{font:400 22px/1.4 Lato,Arial,sans-serif;color:${C.ink};opacity:.75;margin:28px 0 0;max-width:820px}
.body{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.chip{align-self:flex-start;font:700 30px/1 Lato,Arial,sans-serif;background:${C.yellow};color:${C.navy};border-radius:99px;padding:16px 28px;margin:0 0 40px}
.yellow .chip,.navy .chip{background:${C.yellow};color:${C.navy}}
h1{font:800 104px/1.02 Nunito,Arial,sans-serif;letter-spacing:-.02em;margin:0 0 36px}
h2{font:800 80px/1.05 Nunito,Arial,sans-serif;letter-spacing:-.015em;margin:0 0 40px;color:${C.navy}}
.navy h2{color:#fff}
.sub{font:400 42px/1.35 Lato,Arial,sans-serif;margin:0;color:${C.soft};max-width:860px}
.yellow h1{color:${C.navy}}
.yellow .sub{color:${C.ink}}
.lead{font:700 42px/1.3 Lato,Arial,sans-serif;margin:0 0 44px;color:${C.ink};max-width:880px}
strong{font-weight:700;color:${C.navy}}
.navy strong{color:${C.yellow}}
.bul{list-style:none;margin:0;padding:0}
.bul li{font:400 38px/1.35 Lato,Arial,sans-serif;padding:24px 0 24px 64px;border-top:2px solid ${C.rule};position:relative}
.bul li:first-child{border-top:0}
.bul li::before{content:"";position:absolute;left:4px;top:38px;width:26px;height:26px;border-radius:6px;background:${C.yellow}}
.nums{list-style:none;margin:0;padding:0;counter-reset:n}
.nums li{counter-increment:n;font:400 38px/1.3 Lato,Arial,sans-serif;padding:26px 0 26px 92px;border-top:2px solid ${C.rule};position:relative}
.nums li:first-child{border-top:0}
.nums li::before{content:counter(n);position:absolute;left:0;top:22px;width:62px;height:62px;border-radius:14px;background:${C.navy};color:#fff;font:800 34px/62px Nunito,Arial,sans-serif;text-align:center}
.url{align-self:flex-start;font:800 54px/1 Nunito,Arial,sans-serif;background:${C.navy};color:#fff;border-radius:22px;padding:30px 40px;margin:56px 0 40px}
.note{font:400 34px/1.4 Lato,Arial,sans-serif;margin:0;color:${C.ink};max-width:820px}
.foot{display:flex;justify-content:space-between;align-items:center}
.me{display:flex;align-items:center;gap:20px;font:400 26px/1.25 Lato,Arial,sans-serif}
.me img{width:72px;height:72px;border-radius:50%;background:#fff}
.me b{display:block;font:800 30px/1.2 Nunito,Arial,sans-serif}
.navy .me{color:${C.soft}}
.navy .me b{color:#fff}
.swipe{display:flex;align-items:center;gap:14px;font:800 32px/1 Nunito,Arial,sans-serif;color:${C.yellow}}
.route{display:flex;flex-direction:column;gap:22px;margin:0 0 44px;opacity:.95}
.rr{display:grid;grid-template-columns:repeat(${areas.length},1fr);align-items:center;position:relative;height:30px}
.rr::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:4px solid ${C.line}}
.rr.z::before{border-top-style:dashed;border-color:rgba(255,255,255,.3)}
.rr.ru::before{border-top:4px dashed ${C.coral}}
.rc{display:flex;justify-content:center;position:relative}
.rc i{display:block;border-radius:50%;background:${C.yellow}}
.rc .s1{width:18px;height:18px}
.rc .s2{width:40px;height:40px;box-shadow:0 0 0 8px ${C.navy}}
.route.big{gap:0;margin:0 0 30px}
.route.big .rh,.route.big .rr{grid-template-columns:300px repeat(${areas.length},1fr);display:grid}
.route.big .rh span{font:700 24px/1.15 Lato,Arial,sans-serif;color:${C.soft2};text-align:center;padding:0 4px 18px;align-self:end}
.route.big .rr{height:92px;border-top:2px solid rgba(255,255,255,.14)}
.route.big .rr::before{left:300px}
.rl{font:700 30px/1.2 Lato,Arial,sans-serif;color:#fff;padding-right:14px;position:relative;z-index:1}
.rl em{display:inline-block;font:700 20px/1 Lato,Arial,sans-serif;font-style:normal;background:${C.coral};color:${C.ink};border-radius:99px;padding:6px 12px;margin-left:10px;vertical-align:4px}
.key{font:400 26px/1.4 Lato,Arial,sans-serif;color:${C.soft2};margin:0}
</style></head><body>${all.map((s, n) => slide(s, n + 1)).join("")}</body></html>`;
}

function countPages(file) {
  const raw = fs.readFileSync(file, "latin1");
  return (raw.match(/\/Type\s*\/Page(?!s)/g) || []).length;
}

function writeIssueList() {
  const dir = path.join(HERE, "issues");
  const rows = fs
    .readdirSync(dir)
    .filter(f => /^\d{4}-w\d{2}\.json$/.test(f))
    .map(f => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
    .filter(x => fs.existsSync(path.join(ROOT, "client/public/newsletter", `claude-this-week-${x.id}.pdf`)))
    .sort((a, b) => (a.id < b.id ? 1 : -1))
    .map(x => {
      const file = path.join(ROOT, "client/public/newsletter", `claude-this-week-${x.id}.pdf`);
      return {
        id: x.id,
        no: x.no,
        from: x.from,
        to: x.to,
        dates: range(x.from, x.to),
        title: plain(x.headline),
        summary: plain(x.dek),
        highlights: x.tldr.map(plain),
        pdf: `/newsletter/claude-this-week-${x.id}.pdf`,
        pages: countPages(file),
        sizeKb: Math.round(fs.statSync(file).size / 1024),
      };
    });
  const ts = `// Generated by scripts/newsletter/build.mjs. Don't edit by hand: change the
// issue file in scripts/newsletter/issues/ and run the script again.
export type NewsletterIssue = {
  id: string;
  no: number;
  from: string;
  to: string;
  dates: string;
  title: string;
  summary: string;
  highlights: string[];
  pdf: string;
  pages: number;
  sizeKb: number;
};

export const newsletterIssues: NewsletterIssue[] = ${JSON.stringify(rows, null, 2)};
`;
  fs.writeFileSync(path.join(ROOT, "client/src/data/newsletterIssues.ts"), ts);
  console.log(`Issue list: client/src/data/newsletterIssues.ts (${rows.length} issue${rows.length === 1 ? "" : "s"})`);
}
