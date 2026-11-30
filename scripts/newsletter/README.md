# Claude This Week

A free weekly newsletter on new Claude features for marketers. Each issue is
published at https://mrsobhani.uk/newsletter/ as a PDF and shared on LinkedIn
as a carousel.

## Weekly flow

1. **Monday morning**: a scheduled Claude task researches the past week
   (Monday to Sunday), writes the issue in Persian and English and saves both
   as a draft in Mori's private newsletter page on Claude. It then asks Mori to
   confirm or send changes.
2. **Mori confirms** (or asks for changes, which Claude applies first).
3. **Claude publishes**:
   - works on `main`, which is the branch that deploys. The repository's
     default branch is a different one, so after cloning run
     `git fetch --depth=50 origin main && git checkout -B main origin/main`;
   - saves the English issue as `issues/<id>.json`, including the `carousel`
     and `post` fields and the PDF fields described under "Issue file";
   - runs `node scripts/newsletter/build.mjs <id>`;
   - checks the layout (see "Checking the PDF") and the slide previews in
     `newsletter-out/`;
   - commits `issues/<id>.json`, both PDFs in `client/public/newsletter/`
     (`claude-this-week-<id>.pdf` and `claude-this-week-<id>-carousel.pdf`)
     and `client/src/data/newsletterIssues.ts` to `main` and pushes. GitHub
     Actions deploys the site;
   - once the deploy has succeeded, posts the carousel to Mori's LinkedIn with
     the Upload-Post connector: `upload_document` with `user` "default",
     `documentPathOrUrl` https://mrsobhani.uk/newsletter/claude-this-week-<id>-carousel.pdf,
     `title` "Claude This Week, Issue N: <cover title>", `description` = the
     post text and `linkedinVisibility` "PUBLIC". It runs the call first
     without `confirmed` to get the preview, and with `confirmed: true` only
     for the exact carousel and text Mori approved. Then it polls `get_status`
     until the post is published.

## Build

```bash
node scripts/newsletter/build.mjs 2026-w48
```

Needs Node 20+, Playwright with Chromium, and `pdftotext` (poppler-utils) for
the page numbers and the page fill report. Without `pdftotext` the PDF still
builds, but "In this issue" has no page numbers.

| File | What it is |
| --- | --- |
| `client/public/newsletter/claude-this-week-<id>.pdf` | The download on the site (A4) |
| `client/public/newsletter/claude-this-week-<id>-carousel.pdf` | Copy of the carousel, so Upload-Post can fetch it from a public URL |
| `client/src/data/newsletterIssues.ts` | Issue list for the page, rebuilt from every issue file that has a PDF |
| `newsletter-out/claude-this-week-<id>-carousel.pdf` | LinkedIn document post, 1080 x 1350 |
| `newsletter-out/claude-this-week-<id>-slide-NN.png` | Slide previews |
| `newsletter-out/claude-this-week-<id>-linkedin.txt` | LinkedIn post text |

`newsletter-out/` is not committed. Rebuilding an issue that is already posted
also rewrites its carousel PDF; if the carousel shouldn't change, restore it
with `git checkout -- client/public/newsletter/claude-this-week-<id>-carousel.pdf`.

What's in the folder:

- `fonts/`: Inter and Inter Tight for the PDF, Nunito and Lato for the
  carousel (all SIL Open Font License, licence files alongside).
- `icons/`: Lucide icons (ISC licence). An icon is named by its file name
  without `.svg`. To add one, copy its SVG from the `lucide-static` package.
  Unknown names fall back to `sparkles`.
- `assets/qr-newsletter.svg`: QR code for https://mrsobhani.uk/newsletter/.

## The PDF

Page 1 has the cover, "In this issue" (with page numbers and links to each
story), "The week in 60 seconds" and the about box. Then come the channel map,
the stories and the quiz. The PDF has bookmarks for every heading.

Each story is laid out the same way: a coloured tag, the heading, a one-line
lead, then the points on the left and the "Watch and read" cards (videos and
links) on the right. Visual blocks replace paragraphs wherever the content is a
sequence, a set of options, numbers or a one-to-many relationship.

Blocks never split across pages, and a heading always stays on the page of the
block under it. A block that doesn't fit moves whole to the next page, which
can leave a gap.

## Checking the PDF

1. The build prints `Page fill`, how far down each page the text reaches. Every
   page except the last should be at about 70% or more.
2. Look at every page (for example with the Read tool, pages "1-N").
3. To close a gap, move a visual between `top`, `main` and after the points
   (see `place` below), or put a short visual in `main` so it sits beside the
   cards. Don't cut content to make it fit.

## Issue file

`issues/<id>.json`, where `<id>` is the ISO year and week, e.g. `2026-w48`.
Copy the newest file as a template.

- `id`, `no`, `from`, `to` (dates as YYYY-MM-DD)
- `headline`, `dek`, `tldr` (4-5 items)
- `map`: `areas` (six columns: Google Ads, Meta Ads, SEO, GA4, Content,
  Social) and `rows` (`t`, `s` = a section id, `v` = six values 0/1/2,
  `rumour: true` when unconfirmed)
- `sections`:
  - `id`, `title`, `points`
  - `tag`: the label on the coloured pill, e.g. "Google Ads"
  - `short`: a few words for "In this issue"
  - `lead`: one sentence under the heading
  - `cat` (optional): the colour and icon, one of `news`, `product`, `ads`,
    `ga4`, `seo`, `content`, `dev`, `rumour`. Without it, an id with one of
    those names uses it, the first section is `news` and the rest `product`.
  - `videos` (`t`, `u`, `d`, `ch`, `len`, `n`, `official`), `links` (`t`,
    `src`, `u`, `n`)
  - `visuals` (optional, see below)
- `quiz`: `q`, `a`
- `carousel`: `cover` (`title`, `sub`), `slides` (`list` with `items`,
  `item` with `tag`, `title`, `lead`, `bullets`, or `map`), `cta` (`title`,
  `sub`, `url`). Cover and closing slides are added automatically; keep the
  total at 8 to 10 slides.
- `post`: the LinkedIn post text, ending with the link
  https://mrsobhani.uk/newsletter/

### Visual blocks

Each visual has a `type`, an optional `title` and an optional `place`:
`"top"` runs full width before the points, `"main"` sits under the points
beside the "Watch and read" cards, and anything else runs full width after the
points. `icon` fields take an icon name from `icons/`.

| `type` | Fields | Use it for |
| --- | --- | --- |
| `steps` | `items`: `icon`, `title`, `text` | How to do something, in order (3-4 steps) |
| `levels` | `items`: `icon`, `title`, `text` | Tiers that build on each other, drawn as rising bars |
| `stats` | `items`: `value`, `label` | Three or four key numbers |
| `options` | `items`: `icon`, `tag`, `title`, `points` | Choices side by side; in `main` they stack as rows |
| `fanout` | `from` (`icon`, `title`, `text`), `to` (`icon`, `title`) | One input that leads to several outputs |
| `callout` | `icon`, `title`, `items` | Limits and things to know, in two columns |
| `command` | `code`, `note` | A single command or prompt to copy |

Inside text, only `**bold**` and `` `code` `` are supported. Only the past
week's news goes in an issue. Rumours stay in a section of their own and are
called unconfirmed.
