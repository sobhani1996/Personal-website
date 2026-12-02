// Builds the link preview image (client/public/og-image.jpg, 1200 x 630) that
// WhatsApp, LinkedIn and others show when someone shares mrsobhani.uk.
//
//   node scripts/og-image.mjs
//
// Uses the brand fonts (Bricolage Grotesque for headings, Lato for body text,
// bundled in scripts/newsletter/fonts) and the brand colours from the site.
// Needs Playwright with Chromium.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = path.resolve(import.meta.dirname, "..");
const FONTS = path.join(ROOT, "scripts/newsletter/fonts");
const OUT = path.join(ROOT, "client/public/og-image.jpg");
const PHOTO = path.join(ROOT, "client/public/images/hero-portrait.jpg");

const C = { yellow: "#FFC200", navy: "#0E3778", ink: "#132139", pale: "#DBEAFE" };

const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const font = (file, family, weight) =>
  `@font-face{font-family:"${family}";font-weight:${weight};src:url(${dataUri(path.join(FONTS, file), "font/woff2")}) format("woff2")}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${font("bricolage-grotesque-latin-800-normal.woff2", "Bricolage Grotesque", 800)}
${font("lato-latin-400-normal.woff2", "Lato", 400)}
${font("lato-latin-700-normal.woff2", "Lato", 700)}
*{box-sizing:border-box}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{position:relative;background:${C.navy};font-family:Lato,sans-serif;color:#fff}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgb(255 255 255/.06) 1px,transparent 1px),linear-gradient(to bottom,rgb(255 255 255/.06) 1px,transparent 1px);background-size:44px 44px}
.glow{position:absolute;inset:0;background:radial-gradient(520px 380px at 960px 90px,rgb(255 194 0/.22),transparent 70%),radial-gradient(640px 460px at 80px 640px,rgb(96 165 250/.28),transparent 70%)}
.copy{position:absolute;left:72px;top:78px;width:680px}
.tag{display:inline-block;font:700 18px/1 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:${C.pale};border:1.5px solid rgb(219 234 254/.35);border-radius:99px;padding:12px 20px}
h1{font:800 70px/1.04 "Bricolage Grotesque",sans-serif;letter-spacing:-.025em;margin:30px 0 30px}
.hl{position:relative;display:inline-block;white-space:nowrap;color:${C.yellow}}
.hl svg{position:absolute;left:0;bottom:-14px;width:100%;height:24px}
p{font:400 28px/1.4 Lato,sans-serif;color:${C.pale};margin:0;max-width:640px}
p b{font-weight:700;color:#fff}
.foot{display:flex;align-items:center;gap:22px;margin-top:38px}
.btn{font:700 22px/1 Lato,sans-serif;background:${C.yellow};color:${C.ink};border-radius:99px;padding:18px 28px}
.url{font:700 22px/1 Lato,sans-serif;color:${C.pale}}
.photo{position:absolute;right:76px;top:125px;width:380px;height:380px;border-radius:50%;padding:10px;background:${C.yellow};box-shadow:0 0 0 12px rgb(255 255 255/.12),0 30px 60px rgb(0 0 0/.35)}
.photo div{width:100%;height:100%;border-radius:50%;border:8px solid ${C.navy};background:url(${dataUri(PHOTO, "image/jpeg")}) 97% 46%/190% auto no-repeat}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:${C.yellow}}
</style></head><body>
<div class="grid"></div><div class="glow"></div>
<div class="copy">
  <span class="tag">Mori Sobhani · Google &amp; Meta Ads for Shopify</span>
  <h1>Google Ads &amp;<br>Meta Ads for <span class="hl">Shopify stores<svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13 C 70 4, 200 2, 297 11" stroke="${C.yellow}" stroke-width="7" stroke-linecap="round" fill="none"/></svg></span></h1>
  <p>Free setup. I only earn <b>3–7% of the conversion value</b> your ads bring in.</p>
  <div class="foot"><span class="btn">Book a free strategy call</span><span class="url">mrsobhani.uk</span></div>
</div>
<div class="photo"><div></div></div>
<div class="bar"></div>
</body></html>`;

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const name of ["playwright", "/opt/npm-tools/node_modules/playwright"]) {
    try {
      return req(name);
    } catch {}
  }
  throw new Error("Playwright isn't installed. Run: npm i -g playwright && npx playwright install chromium");
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT, type: "jpeg", quality: 88 });
await browser.close();
console.log(`Link preview: ${path.relative(ROOT, OUT)} (${Math.round(fs.statSync(OUT).size / 1024)} KB)`);
