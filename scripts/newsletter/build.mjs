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
// Needs Playwright with Chromium, and pdftotext (poppler-utils) for the page numbers in
// "In this issue". Fonts (SIL Open Font License) are in ./fonts, icons (Lucide, ISC licence) in ./icons.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, "../..");
const SITE = "https://mrsobhani.uk";
const LINKEDIN = "https://www.linkedin.com/in/mori-sobhani/";
const C = { navy: "#13377a", yellow: "#ffc21f", bg: "#eef1f7", ink: "#152139", mute: "#5c6782", rule: "#dde3ee", coral: "#ff8a5c" };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Newsletter section styles. A section picks one with "cat", or by its id.
const CAT = {
  news: { label: "Main story", color: "#4f46e5", tint: "#eef2ff", light: "#a5b4fc", icon: "sparkles" },
  product: { label: "Product news", color: "#4f46e5", tint: "#eef2ff", light: "#a5b4fc", icon: "newspaper" },
  ads: { label: "Google Ads and Meta Ads", color: "#2563eb", tint: "#eff6ff", light: "#93c5fd", icon: "megaphone" },
  ga4: { label: "GA4", color: "#ea580c", tint: "#fff7ed", light: "#fdba74", icon: "chart-line" },
  seo: { label: "SEO", color: "#059669", tint: "#ecfdf5", light: "#6ee7b7", icon: "search" },
  content: { label: "Content and social", color: "#db2777", tint: "#fdf2f8", light: "#f9a8d4", icon: "pen-line" },
  dev: { label: "For developers", color: "#475569", tint: "#f1f5f9", light: "#cbd5e1", icon: "code-xml" },
  rumour: { label: "Rumour", color: "#d97706", tint: "#fffbeb", light: "#fcd34d", icon: "radio-tower" },
};
const MARGIN = { top: 13, bottom: 16, side: 14 }; // A4 page margins in mm; the footer sits in the bottom one
const QUIZ = { color: "#7c3aed", tint: "#f5f3ff", light: "#c4b5fd" };
const QUIZ_TITLE = "Test yourself on this week";
const AREA_ICONS =["target", "megaphone", "search", "chart-line", "pen-line", "share-2"];
const VISUALS = new Set(["steps", "levels", "stats", "options", "fanout", "callout", "command"]);
const iconCache = new Map();

const id = process.argv[2];
if (!/^\d{4}-w\d{2}$/.test(id || "")) {
  console.error("Usage: node scripts/newsletter/build.mjs <id>, for example 2026-w48");
  process.exit(1);
}
const issueFile = path.join(HERE, "issues", `${id}.json`);
const issue = JSON.parse(fs.readFileSync(issueFile, "utf8"));
check(issue);

const pdfName = `claude-this-week-${id}.pdf`;
const pdfPath = path.join(ROOT, "client/public/newsletter", pdfName);
const outDir = path.join(ROOT, "newsletter-out");
fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const render = async pages => {
    await page.setContent(newsletterHtml(issue, pages), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      // Bookmarks from the headings, and a tagged PDF for screen readers and reflow on phones.
      outline: true,
      tagged: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;padding:0 ${MARGIN.side}mm;display:flex;justify-content:space-between;font:7.5px Helvetica,Arial,sans-serif;color:#6b7280"><span>Claude This Week, Issue ${issue.no}</span><span>mrsobhani.uk/newsletter</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
      margin: { top: `${MARGIN.top}mm`, bottom: `${MARGIN.bottom}mm`, left: `${MARGIN.side}mm`, right: `${MARGIN.side}mm` },
    });
  };
  // First pass finds the page each story starts on; the second prints those numbers in "In this issue".
  await render(null);
  const pages = sectionPages(pdfPath, issue);
  if (pages) {
    await render(pages);
    const again = sectionPages(pdfPath, issue);
    if (!again || Object.keys(pages).some(k => again[k] !== pages[k])) console.warn("Warning: page numbers moved in the second pass. Check 'In this issue'.");
  }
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
const fill = pageFill(pdfPath);
if (fill) console.log(`Page fill: ${fill.map((f, k) => `p${k + 1} ${f}%`).join(", ")}`);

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

// How far down each page the text reaches, as a share of the space above the footer. A page much
// emptier than the rest usually means a block didn't fit and moved to the next page.
function pageFill(file) {
  let html;
  try {
    html = execFileSync("pdftotext", ["-bbox", file, "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return null;
  }
  const MM = 72 / 25.4;
  return html
    .split("<page ")
    .slice(1)
    .map(p => {
      const h = Number(/height="([\d.]+)"/.exec(p)?.[1] || 841.89);
      const top = MARGIN.top * MM, bottom = h - MARGIN.bottom * MM;
      const ys = [...p.matchAll(/yMax="([\d.]+)"/g)].map(m => Number(m[1])).filter(y => y < bottom);
      return ys.length ? Math.round((100 * (Math.max(...ys) - top)) / (bottom - top)) : 0;
    });
}

// The page each story's heading is on, read back from the PDF text. Returns null when pdftotext
// (poppler-utils) isn't installed or a heading can't be found; "In this issue" then shows no numbers.
function sectionPages(file, i) {
  let text;
  try {
    text = execFileSync("pdftotext", ["-layout", file, "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    console.warn("pdftotext isn't available, so 'In this issue' has no page numbers.");
    return null;
  }
  const flat = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
  const pages = text.split("\f").map(flat);
  const heads = i.sections.map(s => [s.id, s.title]);
  if ((i.quiz || []).length) heads.push(["quiz", QUIZ_TITLE]);
  const out = {};
  for (const [key, title] of heads) {
    const needle = flat(plain(title)).slice(0, 40);
    const n = pages.findIndex((p, k) => k > 0 && p.includes(needle));
    if (n < 0) {
      console.warn(`Couldn't find the heading of "${key}" in the PDF, so 'In this issue' has no page numbers.`);
      return null;
    }
    out[key] = n + 1;
  }
  return out;
}

function check(i) {
  const need = ["id", "no", "from", "to", "headline", "dek", "tldr", "map", "sections"];
  for (const k of need) if (i[k] == null) throw new Error(`Issue is missing "${k}"`);
  if (i.id !== id) throw new Error(`Issue id ${i.id} doesn't match ${id}`);
  const ids = new Set(i.sections.map(s => s.id));
  for (const r of i.map.rows) if (!ids.has(r.s)) throw new Error(`Map row "${r.t}" points to missing section "${r.s}"`);
  for (const s of i.sections) {
    for (const x of [...(s.videos || []), ...(s.links || [])]) if (!/^https:\/\//.test(x.u)) throw new Error(`Bad link: ${x.u}`);
    for (const v of s.visuals || []) if (!VISUALS.has(v.type)) throw new Error(`Unknown visual "${v.type}" in section ${s.id}`);
  }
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
function fontFaces(list) {
  return list
    .map(([file, family, weight]) => `@font-face{font-family:"${family}";font-weight:${weight};font-style:normal;src:url(${dataUri(path.join(HERE, "fonts", file), "font/woff2")}) format("woff2")}`)
    .join("\n");
}
function fonts() {
  return fontFaces([
    ["nunito-latin-600-normal.woff2", "Nunito", 600],
    ["nunito-latin-700-normal.woff2", "Nunito", 700],
    ["nunito-latin-800-normal.woff2", "Nunito", 800],
    ["lato-latin-400-normal.woff2", "Lato", 400],
    ["lato-latin-700-normal.woff2", "Lato", 700],
  ]);
}
function interFonts() {
  return fontFaces([
    ["inter-latin-400-normal.woff2", "Inter", 400],
    ["inter-latin-500-normal.woff2", "Inter", 500],
    ["inter-latin-600-normal.woff2", "Inter", 600],
    ["inter-latin-700-normal.woff2", "Inter", 700],
    ["inter-tight-latin-700-normal.woff2", "Inter Tight", 700],
    ["inter-tight-latin-800-normal.woff2", "Inter Tight", 800],
  ]);
}
function icon(name, cls = "ic") {
  const want = /^[a-z0-9-]+$/.test(name || "") && fs.existsSync(path.join(HERE, "icons", `${name}.svg`)) ? name : "sparkles";
  if (!iconCache.has(want)) {
    const raw = fs.readFileSync(path.join(HERE, "icons", `${want}.svg`), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
    // Strip size and class from the outer <svg> tag only: inner <rect> elements need their width and height.
    iconCache.set(want, raw.replace(/<svg\b[^>]*>/, tag => tag.replace(/\s(class|width|height)="[^"]*"/g, "")));
  }
  return iconCache.get(want).replace("<svg", `<svg class="${cls}" aria-hidden="true"`);
}
function levels(row, n) {
  return Array.from({ length: n }, (_, k) => (row.v[k] === 2 ? 2 : row.v[k] === 1 ? 1 : 0));
}

function newsletterHtml(i, pages) {
  const areas = i.map.areas;
  const byId = new Map(i.sections.map((s, k) => [s.id, { s, k }]));
  const catKey = (s, k) => (CAT[s.cat] ? s.cat : CAT[s.id] ? s.id : k === 0 ? "news" : "product");
  const sty = (s, k) => CAT[catKey(s, k)];
  const rowSty = r => {
    const hit = byId.get(r.s);
    return hit ? sty(hit.s, hit.k) : CAT.product;
  };
  const vars = st => `--c:${st.color};--t:${st.tint};--l:${st.light}`;

  // Cover art: this week's route map drawn as lines and stops.
  const art = (() => {
    const rows = i.map.rows, W = 1000, RH = 32, H = rows.length * RH + 10;
    const xs = areas.map((_, k) => 90 + (k * (W - 180)) / Math.max(1, areas.length - 1));
    const body = rows
      .map((r, n) => {
        const y = 15 + n * RH, v = levels(r, areas.length), z = v.every(x => !x), st = rowSty(r);
        const col = r.rumour ? CAT.rumour.light : st.light;
        const line = `<line x1="20" x2="${W - 20}" y1="${y}" y2="${y}" stroke="${col}" stroke-opacity="${z ? 0.45 : 0.6}" stroke-width="3" ${z || r.rumour ? 'stroke-dasharray="10 9"' : ""}/>`;
        const dots = v.map((x, k) => (x ? `<circle cx="${xs[k]}" cy="${y}" r="${x === 2 ? 10 : 5}" fill="${col}"${x === 2 ? ' stroke="#0f172a" stroke-width="5"' : ""}/>` : "")).join("");
        return line + dots;
      })
      .join("");
    return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${body}</svg>`;
  })();

  // Without page numbers (first pass) a hidden "0" keeps each row the same width.
  const pg = key => (pages?.[key] ? `<span class="pg">p. ${pages[key]}</span>` : `<span class="pg" style="visibility:hidden">p. 0</span>`);
  const inThis = [
    ...i.sections.map((s, k) => {
      const st = sty(s, k);
      return `<li style="${vars(st)}"><a href="#s-${esc(s.id)}"><span class="dotic">${icon(st.icon)}</span><span class="it"><b>${esc(s.tag || st.label)}</b>${esc(plain(s.short || s.title))}</span>${pg(s.id)}</a></li>`;
    }),
    ...((i.quiz || []).length ? [`<li style="${vars(QUIZ)}"><a href="#s-quiz"><span class="dotic">${icon("lightbulb")}</span><span class="it"><b>Quick check</b>Test yourself on this week</span>${pg("quiz")}</a></li>`] : []),
  ].join("");

  const mapRows = i.map.rows
    .map(r => {
      const v = levels(r, areas.length), z = v.every(x => !x), st = r.rumour ? CAT.rumour : rowSty(r);
      return `<tr class="${z ? "z" : ""}${r.rumour ? " ru" : ""}" style="${vars(st)}"><td class="l"><a href="#s-${esc(r.s)}">${md(r.t)}</a>${r.rumour ? '<span class="rtag">Rumour</span>' : ""}</td>${v.map(x => `<td class="c">${x ? `<span class="dot d${x}"></span>` : ""}</td>`).join("")}</tr>`;
    })
    .join("");

  const watch = v => `<a class="card watch" href="${esc(v.u)}"><span class="pl">${icon("play")}</span><span class="cx"><span class="ct">${esc(v.t)}</span><span class="cm">${esc([v.ch || (v.official ? "Claude (official)" : "YouTube"), v.len, shortDate(v.d)].filter(Boolean).join(", "))}</span>${v.n ? `<span class="cn">${md(v.n)}</span>` : ""}</span></a>`;
  const read = l => `<a class="card read" href="${esc(l.u)}"><span class="pl">${icon("link")}</span><span class="cx"><span class="ct">${esc(l.t)}</span><span class="cm">${esc(l.src)}</span>${l.n ? `<span class="cn">${md(l.n)}</span>` : ""}</span></a>`;

  const visual = v => {
    const head = v.title ? `<h3 class="vh">${md(v.title)}</h3>` : "";
    if (v.type === "steps")
      return `<div class="vis steps">${head}<ol style="grid-template-columns:repeat(${v.items.length},minmax(0,1fr))">${v.items.map((x, n) => `<li><span class="num">${n + 1}</span><span class="sic">${icon(x.icon)}</span><b>${md(x.title)}</b>${x.text ? `<span>${md(x.text)}</span>` : ""}</li>`).join("")}</ol></div>`;
    if (v.type === "levels")
      return `<div class="vis levels">${head}${v.items.map((x, n) => `<div class="lv"><span class="bars">${v.items.map((_, b) => `<i class="${b <= n ? "on" : ""}"></i>`).join("")}</span><span class="sic">${icon(x.icon)}</span><span class="lt"><b>${md(x.title)}</b>${x.text ? `<span>${md(x.text)}</span>` : ""}</span></div>`).join("")}</div>`;
    if (v.type === "stats")
      return `<div class="vis stats">${head}<div class="sg" style="grid-template-columns:repeat(${v.items.length},minmax(0,1fr))">${v.items.map(x => `<div><b>${esc(x.value)}</b><span>${md(x.label)}</span></div>`).join("")}</div></div>`;
    if (v.type === "options")
      return `<div class="vis options">${head}<div class="og" style="grid-template-columns:repeat(${v.items.length},minmax(0,1fr))">${v.items.map(x => `<div class="op"><span class="sic">${icon(x.icon)}</span><div class="ob">${x.tag ? `<span class="otag">${md(x.tag)}</span>` : ""}<b>${md(x.title)}</b><ul>${(x.points || []).map(p => `<li>${md(p)}</li>`).join("")}</ul></div></div>`).join("")}</div></div>`;
    if (v.type === "fanout") {
      const n = v.to.length, IH = 40, GAP = 8, H = n * IH + (n - 1) * GAP, W = 70;
      const paths = v.to.map((_, k) => {
        const y = k * (IH + GAP) + IH / 2;
        return `<path d="M0 ${H / 2} C ${W * 0.55} ${H / 2}, ${W * 0.45} ${y}, ${W} ${y}" fill="none" stroke="var(--c)" stroke-width="2" stroke-opacity=".55"/>`;
      });
      return `<div class="vis fanout">${head}<div class="fg"><div class="from"><span class="sic">${icon(v.from.icon)}</span><b>${md(v.from.title)}</b>${v.from.text ? `<span>${md(v.from.text)}</span>` : ""}</div><svg class="fl" viewBox="0 0 ${W} ${H}" style="height:${H}px" preserveAspectRatio="none" aria-hidden="true">${paths.join("")}</svg><ul class="to" style="gap:${GAP}px">${v.to.map(x => `<li style="height:${IH}px"><span class="sic">${icon(x.icon)}</span>${md(x.title)}</li>`).join("")}</ul></div></div>`;
    }
    if (v.type === "callout")
      return `<div class="vis callout"><div class="ch">${icon(v.icon || "info")}<b>${md(v.title || "Good to know")}</b></div><ul>${(v.items || []).map(x => `<li>${md(x)}</li>`).join("")}</ul></div>`;
    if (v.type === "command")
      return `<div class="vis command">${head}<div class="cmd">${icon("terminal")}<code>${esc(v.code)}</code></div>${v.note ? `<p class="cmdn">${md(v.note)}</p>` : ""}</div>`;
    return "";
  };

  const sections = i.sections
    .map((s, k) => {
      const st = sty(s, k);
      const side = [...(s.videos || []).map(watch), ...(s.links || []).map(read)].join("");
      const pts = `<ul class="pts">${s.points.map(p => `<li>${md(p)}</li>`).join("")}</ul>`;
      // Visual placement: "top" runs full width before the points, "main" sits under the points beside
      // the video cards, anything else runs full width after them.
      const vis = s.visuals || [];
      const top = vis.filter(v => v.place === "top");
      const inMain = side ? vis.filter(v => v.place === "main") : [];
      const after = vis.filter(v => !top.includes(v) && !inMain.includes(v));
      const head = `<div class="sh"><span class="tag">${icon(st.icon)}${esc(s.tag || st.label)}</span></div><h2>${md(s.title)}</h2>${s.lead ? `<p class="lead">${md(s.lead)}</p>` : ""}`;
      const blocks = [...top.map(visual), side ? `<div class="cols"><div>${pts}${inMain.map(visual).join("")}</div><aside><p class="sidel">Watch and read</p>${side}</aside></div>` : pts, ...after.map(visual)];
      // The heading always stays on the same page as the block under it.
      return `<section class="story" id="s-${esc(s.id)}" style="${vars(st)}"><div class="keep">${head}${blocks[0]}</div>${blocks.slice(1).join("")}</section>`;
    })
    .join("");

  const quiz = (i.quiz || []).length
    ? `<section class="quiz" id="s-quiz"><div class="sh"><span class="tag qtag">${icon("lightbulb")}Quick check</span></div><h2>${QUIZ_TITLE}</h2><div class="qw"><ol class="qs">${i.quiz.map((q, n) => `<li><span class="qn">${n + 1}</span><p>${md(q.q)}</p></li>`).join("")}</ol><div class="ans"><b>Answers</b><ol>${i.quiz.map(q => `<li>${md(q.a)}</li>`).join("")}</ol></div></div></section>`
    : "";

  const photo = dataUri(path.join(ROOT, "client/public/images/logo-192.png"), "image/png");
  const qr = dataUri(path.join(HERE, "assets/qr-newsletter.svg"), "image/svg+xml");

  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Claude This Week, Issue ${i.no}</title><style>
${interFonts()}
*{box-sizing:border-box}
body{margin:0;font:10.5pt/1.55 Inter,Arial,sans-serif;color:#111827;-webkit-print-color-adjust:exact;print-color-adjust:exact}
/* pre-wrap keeps the space at each line wrap, so wrapped headings read correctly as PDF bookmarks */
h1,h2,h3{font-family:"Inter Tight",Inter,Arial,sans-serif;letter-spacing:-.01em;white-space:pre-wrap}
a{color:inherit}
strong{font-weight:700;color:#111827}
code{font:9pt ui-monospace,Menlo,Consolas,monospace;background:#f3f4f6;padding:1px 5px;border-radius:4px}
.ic{width:1em;height:1em;stroke-width:2;flex:none}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.wm{font:800 16pt/1 "Inter Tight",Inter,sans-serif;letter-spacing:-.02em}
.wm span{color:#4f46e5}
.isd{font-size:9pt;color:#4b5563;text-align:right}
.isd b{color:#111827}
.cover{background:#0f172a;color:#fff;border-radius:18px;padding:24px 26px 18px;overflow:hidden}
.chip{display:inline-block;font:600 8.5pt/1 Inter,sans-serif;color:#0f172a;background:#fcd34d;border-radius:99px;padding:5px 10px}
.cover h1{font-weight:800;font-size:29pt;line-height:1.06;margin:14px 0 8px;max-width:150mm}
.cover .dek{font-size:12pt;line-height:1.5;color:#cbd5e1;margin:0 0 16px;max-width:150mm}
.art{display:block;width:100%;height:auto}
.two{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:16px}
.lab{font:700 8pt/1 Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#6b7280;margin:0 0 8px}
.inthis{list-style:none;margin:0;padding:0}
.inthis li{padding:6px 0;border-top:1px solid #f1f5f9;font-size:9.5pt;line-height:1.35}
.inthis li:first-child{border-top:0}
.inthis a{display:flex;gap:10px;align-items:flex-start;text-decoration:none;color:inherit}
.it{flex:1;min-width:0}
.pg{flex:none;font:600 8pt/1 Inter,sans-serif;color:#6b7280;background:#f3f4f6;border-radius:99px;padding:4px 7px;margin-top:5px}
.inthis b{display:block;font-size:8pt;color:var(--c);text-transform:uppercase;letter-spacing:.03em}
.dotic{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:var(--t);color:var(--c);font-size:13px;flex:none}
.tl{list-style:none;margin:0;padding:0;counter-reset:t}
.tl li{counter-increment:t;position:relative;padding:6px 0 6px 30px;border-top:1px solid #f1f5f9;font-size:9.5pt;line-height:1.45}
.tl li:first-child{border-top:0}
.tl li::before{content:counter(t);position:absolute;left:0;top:6px;width:20px;height:20px;border-radius:50%;background:#111827;color:#fff;font:700 9pt/20px Inter,sans-serif;text-align:center}
.mapb{break-inside:avoid;margin-top:20px;border:1px solid #e5e7eb;border-radius:16px;padding:16px 18px 12px}
.mapb h2{font-size:15pt;margin:0 0 2px}
.mapb .sub{font-size:9pt;color:#6b7280;margin:0 0 10px}
.mapb table{width:100%;border-collapse:collapse}
.mapb th{font:600 7.5pt/1.2 Inter,sans-serif;color:#4b5563;text-align:center;padding:0 2px 8px;width:11.5%;vertical-align:bottom}
.mapb th:first-child{width:auto}
.mapb th .ic{display:block;margin:0 auto 4px;font-size:15px;color:#111827}
.mapb td{border-top:1px solid #f1f5f9;height:27px;text-align:center;position:relative}
.mapb td.l{text-align:left;font-weight:600;font-size:9.5pt;padding-right:8px}
.mapb td.l a{color:inherit;text-decoration:none}
.mapb td.c::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:2.5px solid var(--c);opacity:.35}
.mapb tr.z td.c::before,.mapb tr.ru td.c::before{border-top-style:dashed}
.dot{position:relative;display:inline-block;border-radius:50%;background:var(--c);vertical-align:middle}
.d1{width:8px;height:8px}
.d2{width:16px;height:16px;box-shadow:0 0 0 3px #fff,0 0 0 4.5px var(--c)}
.rtag{font:600 7pt Inter,sans-serif;background:#fef3c7;color:#92400e;border-radius:99px;padding:1px 6px;margin-left:6px;vertical-align:1px}
.key{font-size:8pt;color:#6b7280;margin:8px 0 0}
.story{margin-top:22px}
.keep{break-inside:avoid}
.sh{break-after:avoid}
.tag{display:inline-flex;align-items:center;gap:6px;font:700 8pt/1 Inter,sans-serif;letter-spacing:.03em;text-transform:uppercase;color:var(--c);background:var(--t);border-radius:99px;padding:6px 10px}
.tag .ic{font-size:11px}
.story h2,.quiz h2{font-size:17pt;line-height:1.15;margin:8px 0 6px;break-after:avoid}
.lead{font-size:11.5pt;line-height:1.45;color:#374151;margin:0 0 10px;font-weight:500;break-after:avoid}
.cols{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:18px;align-items:start;break-inside:avoid;margin-top:10px}
.pts{margin:0;padding:0;list-style:none}
.pts li{position:relative;padding:0 0 7px 16px}
.pts li::before{content:"";position:absolute;left:1px;top:7px;width:7px;height:7px;border-radius:2px;background:var(--c)}
.sidel{font:700 7.5pt/1 Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#6b7280;margin:0 0 6px}
.card{display:flex;gap:9px;text-decoration:none;background:var(--t);border-radius:11px;padding:9px 10px;margin-bottom:7px;break-inside:avoid}
.pl{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--c);color:#fff;font-size:11px;flex:none}
.watch .pl .ic{fill:#fff;stroke:none;margin-left:2px}
.cx{display:flex;flex-direction:column;min-width:0}
.ct{font-weight:600;font-size:8.8pt;line-height:1.3;color:#111827}
.cm{font-size:7.8pt;color:#6b7280;margin-top:2px}
.cn{font-size:8pt;color:#374151;margin-top:3px;line-height:1.35}
.vis{margin-top:12px;break-inside:avoid}
.vh{font-size:10.5pt;margin:0 0 8px;color:#111827}
.sic{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;background:var(--t);color:var(--c);font-size:15px;flex:none}
.steps ol{list-style:none;margin:0;padding:0;display:grid;gap:12px;position:relative}
.steps li{position:relative;border:1px solid #e5e7eb;border-radius:12px;padding:12px 12px 11px;display:flex;flex-direction:column;gap:6px;font-size:8.8pt;line-height:1.35}
.steps li b{font-size:9.5pt}
.steps li span:last-child{color:#4b5563}
.num{position:absolute;top:-9px;right:10px;width:20px;height:20px;border-radius:50%;background:var(--c);color:#fff;font:700 8.5pt/20px Inter,sans-serif;text-align:center}
.levels{border:1px solid #e5e7eb;border-radius:12px;padding:10px 12px}
.lv{display:flex;align-items:center;gap:12px;padding:7px 0;border-top:1px solid #f1f5f9}
.lv:first-of-type{border-top:0}
.levels .vh{margin-bottom:2px}
.bars{display:flex;gap:3px;align-items:flex-end;width:34px;flex:none}
.bars i{display:block;width:8px;border-radius:2px;background:#e5e7eb}
.bars i:nth-child(1){height:8px}.bars i:nth-child(2){height:13px}.bars i:nth-child(3){height:18px}.bars i:nth-child(4){height:23px}
.bars i.on{background:var(--c)}
.lt{display:flex;flex-direction:column;font-size:8.8pt;line-height:1.35}
.lt span{color:#4b5563}
.sg{display:grid;gap:10px}
.sg div{background:var(--t);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:2px}
.sg b{font:800 20pt/1 "Inter Tight",Inter,sans-serif;color:var(--c)}
.sg span{font-size:8.5pt;color:#374151}
.og{display:grid;gap:10px}
.op{border:1px solid #e5e7eb;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:6px}
.ob{display:flex;flex-direction:column;gap:6px;min-width:0}
.cols .og{grid-template-columns:minmax(0,1fr)!important;gap:7px}
.cols .op{flex-direction:row;gap:10px;padding:10px 12px}
.op b{font-size:9.8pt;line-height:1.3}
.otag{align-self:flex-start;font:600 7.5pt/1 Inter,sans-serif;color:var(--c);background:var(--t);border-radius:99px;padding:4px 8px}
.op ul{margin:0;padding:0;list-style:none;font-size:8.6pt;line-height:1.4;color:#374151}
.op li{position:relative;padding-left:12px;margin-top:3px}
.op li::before{content:"";position:absolute;left:0;top:6px;width:5px;height:5px;border-radius:50%;background:var(--c)}
.fg{display:grid;grid-template-columns:44mm 70px minmax(0,1fr);align-items:center}
.from{background:var(--c);color:#fff;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:4px;font-size:8.8pt}
.from .sic{background:rgba(255,255,255,.18);color:#fff}
.from b{font-size:10pt;color:#fff}
.fl{display:block;width:70px}
.to{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.to li{display:flex;align-items:center;gap:9px;border:1px solid #e5e7eb;border-radius:10px;padding:0 10px;font-size:9pt;font-weight:600}
.to .sic{width:24px;height:24px;font-size:13px}
.callout{background:var(--t);border-radius:12px;padding:11px 14px}
.ch{display:flex;align-items:center;gap:7px;color:var(--c);font-size:13px}
.ch b{font-size:9.5pt;color:#111827}
.callout ul{margin:6px 0 0;padding:0 0 0 16px;font-size:8.8pt;line-height:1.45;color:#374151;columns:2;column-gap:20px}
.callout li{break-inside:avoid;margin-bottom:3px}
.cmd{display:flex;align-items:center;gap:10px;background:#0f172a;color:#e2e8f0;border-radius:10px;padding:11px 14px;font-size:14px}
.cmd code{background:none;color:#e2e8f0;font-size:10pt;padding:0}
.cmdn{font-size:8.5pt;color:#6b7280;margin:5px 0 0}
.quiz{margin-top:24px;break-inside:avoid;--c:#7c3aed;--t:#f5f3ff}
.qw{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start;margin-top:4px}
.qs{list-style:none;margin:0;border:1px solid #e5e7eb;border-radius:12px;padding:3px 12px}
.qs li{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid #f1f5f9;font-size:9.5pt;line-height:1.4}
.qs li:first-child{border-top:0}
.qs p{margin:0;font-weight:600}
.qn{width:20px;height:20px;border-radius:50%;background:#7c3aed;color:#fff;font:700 8.5pt/20px Inter,sans-serif;text-align:center;flex:none}
.ans{background:#f9fafb;border-radius:12px;padding:10px 14px;font-size:8.5pt;line-height:1.45;color:#4b5563}
.ans b{color:#111827}
.ans ol{margin:4px 0 0;padding-left:16px}
.ans li{margin-top:3px}
.about{margin-top:16px;display:grid;grid-template-columns:minmax(0,1fr) 23mm;gap:16px;align-items:center;border:1px solid #e5e7eb;border-radius:14px;padding:10px 12px 10px 14px;break-inside:avoid;font-size:8.5pt;line-height:1.45;color:#374151}
.me{display:flex;gap:10px;align-items:center}
.me img{width:38px;height:38px;border-radius:50%;background:#fff;flex:none}
.me b{display:block;color:#111827;font:700 10pt "Inter Tight",Inter,sans-serif}
.about p{margin:6px 0 0}
.about a{color:#4f46e5;font-weight:600;text-decoration:none}
.qr{text-align:center}
.qr img{display:block;width:100%}
.qr span{display:block;font-size:6.5pt;color:#6b7280;margin-top:1px}
.small{font-size:7.5pt;color:#6b7280}
</style></head><body>
<div class="top"><span class="wm">Claude <span>This Week</span></span><span class="isd"><b>Issue ${i.no}</b><br>${esc(range(i.from, i.to))}</span></div>
<header class="cover"><span class="chip">New Claude features for marketers</span><h1>${md(i.headline)}</h1><p class="dek">${md(i.dek)}</p>${art}</header>
<div class="two">
  <section><p class="lab">In this issue</p><ul class="inthis">${inThis}</ul></section>
  <section><p class="lab">The week in 60 seconds</p><ol class="tl">${i.tldr.map(t => `<li>${md(t)}</li>`).join("")}</ol></section>
</div>
<section class="about"><div><div class="me"><img src="${photo}" alt=""><span><b>Mori Sobhani</b>E-commerce Google Ads and Meta Ads specialist for Shopify stores, UK</span></div><p>A free weekly roundup of new Claude features for marketers. Every issue: <a href="${SITE}/newsletter/">mrsobhani.uk/newsletter</a>. Follow on LinkedIn: <a href="${LINKEDIN}">linkedin.com/in/mori-sobhani</a></p><p class="small">Put together with research and drafting help from Claude. Not affiliated with Anthropic.</p></div><div class="qr"><img src="${qr}" alt="QR code for mrsobhani.uk/newsletter"><span>Every issue</span></div></section>
<section class="mapb"><h2>Which update touches which channel</h2><p class="sub">Each line is one update. A stop means it matters for that channel.</p><table><thead><tr><th></th>${areas.map((a, k) => `<th>${icon(a.icon || AREA_ICONS[k])}${esc(a.t)}</th>`).join("")}</tr></thead><tbody>${mapRows}</tbody></table><p class="key">Large stop: directly useful. Small stop: helpful. Dashed line: not relevant to marketing for now.</p></section>
${sections}
${quiz}
</body></html>`;
}

function carouselHtml(i) {
  const k = i.carousel;
  const logo = dataUri(path.join(ROOT, "client/public/images/logo-192.png"), "image/png");
  const areas = i.map.areas;
  const all = [{ type: "cover" }, ...k.slides, { type: "cta" }];
  const N = all.length;
  const head = n => `<div class="top"><span class="brand">Claude This Week</span><span class="count">${n} / ${N}</span></div>`;
  const foot = swipe => `<div class="foot"><span class="me"><img src="${logo}" alt=""><span><b>Mori Sobhani</b>mrsobhani.uk</span></span>${swipe ? '<span class="swipe">Swipe <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden="true"><path d="M2 12h38M30 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : ""}</div>`;
  const route = big => {
    const rows = i.map.rows;
    return `<div class="route${big ? " big" : ""}">${big ? `<div class="rh"><span></span>${areas.map(a => `<span>${esc(a.t)}</span>`).join("")}</div>` : ""}${rows
      .map(r => {
        const v = levels(r, areas.length);
        const z = v.every(x => !x);
        return `<div class="rr${z ? " z" : ""}${r.rumour ? " ru" : ""}">${big ? `<span class="rl">${md(r.t)}${r.rumour ? "<em>Rumour</em>" : ""}</span>` : ""}${v.map(x => `<span class="rc">${x ? `<i class="s${x}"></i>` : ""}</span>`).join("")}</div>`;
      })
      .join("")}</div>`;
  };
  const slide = (s, n) => {
    if (s.type === "cover")
      return `<section class="slide navy">${head(n)}<div class="body"><p class="chip">Issue ${i.no}, ${esc(range(i.from, i.to))}</p><h1>${md(k.cover.title)}</h1><p class="sub">${md(k.cover.sub)}</p></div>${route(false)}${foot(true)}</section>`;
    if (s.type === "cta")
      return `<section class="slide yellow">${head(n)}<div class="body"><h1>${md(k.cta.title)}</h1><p class="sub">${md(k.cta.sub)}</p><p class="url">${esc(k.cta.url)}</p><p class="note">Link in the post. A new issue every week: follow me so you don't miss the next one.</p></div>${foot(false)}</section>`;
    if (s.type === "map")
      return `<section class="slide navy">${head(n)}<div class="body"><h2>${md(s.title)}</h2>${route(true)}<p class="key">Large dot: directly useful. Small dot: helpful. Dashed: not relevant to marketing for now.</p></div>${foot(false)}</section>`;
    if (s.type === "list")
      return `<section class="slide light">${head(n)}<div class="body"><h2>${md(s.title)}</h2><ol class="nums">${s.items.map(t => `<li>${md(t)}</li>`).join("")}</ol></div>${foot(false)}</section>`;
    return `<section class="slide white">${head(n)}<div class="body">${s.tag ? `<p class="chip">${md(s.tag)}</p>` : ""}<h2>${md(s.title)}</h2>${s.lead ? `<p class="lead">${md(s.lead)}</p>` : ""}<ul class="bul">${(s.bullets || []).map(t => `<li>${md(t)}</li>`).join("")}</ul></div>${foot(false)}</section>`;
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
.body{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.chip{align-self:flex-start;font:700 30px/1 Lato,Arial,sans-serif;background:${C.yellow};color:${C.navy};border-radius:99px;padding:16px 28px;margin:0 0 40px}
h1{font:800 104px/1.02 Nunito,Arial,sans-serif;letter-spacing:-.02em;margin:0 0 36px}
h2{font:800 80px/1.05 Nunito,Arial,sans-serif;letter-spacing:-.015em;margin:0 0 40px;color:${C.navy}}
.navy h2{color:#fff}
.sub{font:400 42px/1.35 Lato,Arial,sans-serif;margin:0;color:#dfe7f6;max-width:860px}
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
.navy .me{color:#dfe7f6}
.navy .me b{color:#fff}
.swipe{display:flex;align-items:center;gap:14px;font:800 32px/1 Nunito,Arial,sans-serif;color:${C.yellow}}
.route{display:flex;flex-direction:column;gap:22px;margin:0 0 44px;opacity:.95}
.rr{display:grid;grid-template-columns:repeat(${areas.length},1fr);align-items:center;position:relative;height:30px}
.rr::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:4px solid rgba(255,194,31,.55)}
.rr.z::before{border-top-style:dashed;border-color:rgba(255,255,255,.3)}
.rr.ru::before{border-top:4px dashed ${C.coral}}
.rc{display:flex;justify-content:center;position:relative}
.rc i{display:block;border-radius:50%;background:${C.yellow}}
.rc .s1{width:18px;height:18px}
.rc .s2{width:40px;height:40px;box-shadow:0 0 0 8px ${C.navy}}
.route.big{gap:0;margin:0 0 30px}
.route.big .rh,.route.big .rr{grid-template-columns:300px repeat(${areas.length},1fr);display:grid}
.route.big .rh span{font:700 24px/1.15 Lato,Arial,sans-serif;color:#c9d6ef;text-align:center;padding:0 4px 18px;align-self:end}
.route.big .rr{height:92px;border-top:2px solid rgba(255,255,255,.14)}
.route.big .rr::before{left:300px}
.rl{font:700 30px/1.2 Lato,Arial,sans-serif;color:#fff;padding-right:14px;position:relative;z-index:1}
.rl em{display:inline-block;font:700 20px/1 Lato,Arial,sans-serif;font-style:normal;background:${C.coral};color:${C.ink};border-radius:99px;padding:6px 12px;margin-left:10px;vertical-align:4px}
.key{font:400 26px/1.4 Lato,Arial,sans-serif;color:#c9d6ef;margin:0}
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
