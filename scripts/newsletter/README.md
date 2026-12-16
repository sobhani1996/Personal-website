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
     and `post` fields;
   - runs `node scripts/newsletter/build.mjs <id>`;
   - checks the PDF and the slide previews in `newsletter-out/`;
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

Needs Node 20+ and Playwright with Chromium. The fonts (Nunito and Lato, SIL
Open Font License) are in `fonts/`. The script writes:

| File | What it is |
| --- | --- |
| `client/public/newsletter/claude-this-week-<id>.pdf` | The download on the site |
| `client/src/data/newsletterIssues.ts` | Issue list for the page, rebuilt from every issue file that has a PDF |
| `newsletter-out/claude-this-week-<id>-carousel.pdf` | LinkedIn document post, 1080 x 1350 |
| `newsletter-out/claude-this-week-<id>-slide-NN.png` | Slide previews |
| `newsletter-out/claude-this-week-<id>-linkedin.txt` | LinkedIn post text |

`newsletter-out/` is not committed.

## Issue file

`issues/<id>.json`, where `<id>` is the ISO year and week, e.g. `2026-w48`.
Copy the newest file as a template.

- `id`, `no`, `from`, `to` (dates as YYYY-MM-DD)
- `theme` (optional): `"claude"` uses the Claude palette (#D97757, #F4F3EE,
  #B1ADA1, #141413) and the Claude symbol from `assets/claude-symbol.png`,
  with a line saying the newsletter is independent and not affiliated with
  Anthropic. Leave it out for the original navy look (issues 1 to 3).
- `headline`, `dek`, `tldr` (4-5 items)
- `map`: `areas` (six columns: Google Ads, Meta Ads, SEO, GA4, Content,
  Social) and `rows` (`t`, `s` = a section id, `v` = six values 0/1/2,
  `rumour: true` when unconfirmed)
- `sections`: `id`, `title`, `points`, `videos` (`t`, `u`, `d`, `ch`, `len`,
  `n`, `official`), `links` (`t`, `src`, `u`, `n`)
- `quiz`: `q`, `a`
- `carousel`: `cover` (`title`, `sub`), `slides` (`list` with `items`,
  `item` with `tag`, `title`, `lead`, `bullets`, or `map`), `cta` (`title`,
  `sub`, `url`, optional `note` for the small line under the link). Cover and closing slides are added automatically; keep the
  total at 8 to 10 slides.
- `post`: the LinkedIn post text, ending with the link
  https://mrsobhani.uk/newsletter/

Inside text, only `**bold**` and `` `code` `` are supported. Only the past
week's news goes in an issue. Rumours stay in a section of their own and are
called unconfirmed.
