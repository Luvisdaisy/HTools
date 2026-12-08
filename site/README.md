# HTools site

The landing page for HTools. Astro, static output, deployed on Vercel. It lives
in this repository on purpose: the page ships with the app version it describes,
and product copy changes land in the same pull request as the release notes.

- `/` — Simplified Chinese (default)
- `/en/` — English

## Run it

```sh
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview
npm run check    # astro check + TypeScript
```

Node 22.23.4 or newer (Astro 7 requirement).

## How it is built

```
src/
  i18n/content.ts        every string, both locales, one typed contract
  layouts/Base.astro     head, meta, hreflang, JSON-LD, reveal observer
  components/            Header, Hero, Specimen, FeatureRow, KeyboardBand,
                         Privacy, Install, Wish, Footer, Mark
  styles/global.css      design tokens + all block styles
  pages/index.astro      zh
  pages/en/index.astro   en
public/
  fonts/                 self-hosted IBM Plex (latin subset only)
  images/                app icon and SwiftUI component renders
```

**Copy is not in the components.** Both locales implement the `Content` interface
in `src/i18n/content.ts`, so a missing or misspelled key fails `npm run check`
instead of shipping a half-translated page. To change wording, edit that file
only.

**Typography is locale-aware.** `html[lang="zh-Hans"]` raises line height, drops
negative tracking, shortens the measure and re-sizes the display type. Latin uses
Plex Sans; Han falls through to PingFang SC / Microsoft YaHei. Never apply
negative letter-spacing to CJK — the tokens handle it.

**The hero specimen is live.** `Specimen.astro` sizes a CSS-only Finder window
from one em unit that tracks the display scale, so the mock stays proportional to
whatever width and height you type. Dimension lines, the toggle, and the reset
control are all driven by ~60 lines of vanilla JS. Without JavaScript the window
still renders at 1000 × 700.

**Screenshots are labelled honestly.** The images are offscreen renders of
SwiftUI components, not hardware captures. Every figure says "interface preview
(sample data)" — keep that framing when editing copy. An unlabelled render
presented as a screenshot is the one claim this page should never make.

## Deploying to Vercel

1. Import `Luvisdaisy/HTools` at [vercel.com/new](https://vercel.com/new).
2. Set **Root Directory** to `site`. Framework preset (Astro), build command
   (`npm run build`) and output directory (`dist`) are detected from
   `vercel.json`; leave them as they are.
3. Deploy. Every later push to `main` that touches `site/` redeploys.

The canonical origin resolves automatically:

```js
// astro.config.mjs
process.env.SITE_URL ?? VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:4321"
```

Set `SITE_URL` in the Vercel project if you attach a custom domain, so canonical
links, `hreflang` and `sitemap-index.xml` point at it. Add that domain in Vercel
first; the page has no other environment dependencies.

## Assets

Images are copied from `docs/images/` and `assets/app-icon.png`. If the UI
previews are regenerated with `scripts/render-ui-previews.sh`, copy the new PNGs
into `site/public/images/` in the same commit, or the page will keep showing the
old build.

Fonts are latin subsets only (one variable Plex Sans, two Plex Mono weights,
about 60 KB total). Chinese text uses the system PingFang SC; do not add a CJK
webfont without measuring what it costs.

## Deliberate limits

- One palette for the whole page: off-white paper, charcoal ink, a single accent
  for measured things. No inverted band — section breaks are hairline rules on
  the same paper, so the page reads as one document.
- One vertical rhythm: every section is padded with `--band`, so the gap between
  any two blocks is identical from hero to footer. New sections should use the
  same token rather than their own margins.
- No client framework. The only script is the specimen plus a scroll observer.
- No analytics, cookies or third-party requests — the page should be able to say
  the same thing about itself that it says about the app.
