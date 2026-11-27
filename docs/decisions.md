# Decisions and deviations

This round favours fidelity to Root Food's patterns. Everything below is either a tradeoff the brief asked me to settle or a deliberate departure from the reference, recorded so the next round can push further.

## Deviations from Root Food

| # | Root Food | This site | Why |
|---|---|---|---|
| 1 | One accent colour per chapter, applied to type and rules on a constant cream page | **Two registers**, surface (paper, ink) and crew (near-black, flash-white, film grain, tungsten accent), switched per *page* | Brief §6. The registers carry the front-of-house / back-of-house story. Spines keep their chapter's register, so the stack reads as a row of book spines with one dark one. |
| 2 | 4 story chapters plus Connect | **4 story spines plus Connect** (Front of house, The work, Back of house, Now), each holding several pages | The brief's 7 chapters × 80px spines would eat 560px of a 1440px screen. Adam asked for at most 5 spines, preferably 4. Copy order A–J is unchanged. |
| 3 | Rotated split wordmark (ROOT / FOOD), letters at natural spacing | ADAM / WILSON in two vertical columns, **letters spread to equal length**, so ADAM is letter-spaced against WILSON | The names have different lengths. Spreading the letters keeps the two columns balanced and gives the "letter-spaced wordmark" the brief asked for. |
| 4 | Gallery is a draggable 3-column grid; rows drift at different speeds | 3 columns that each drift **while that column is in the open window**, sized to the column's real height | Every tile passes fully through view while scrolling, and keyboard focus can bring any tile into view (the gallery computes the scroll position that centres a focused tile). Dragging was dropped because it fought the book scroll and keyboard access. |
| 5 | Gallery lightbox: Close, caption, vertical filmstrip | Same, plus **Previous / Next buttons, arrow keys, a counter, a focus trap**, and Escape that works even mid-animation | Accessibility. |
| 6 | Contact is plain links (phone, mail, map) | **Four contact paths**, each opening a short form in a right-hand drawer (the Book path hidden behind a flag) | Brief §8. The paths use Root's contact-line typography (48px serif, italic values). |
| 7 | Menu: the bands expand into 5 columns with giant rotated titles | Same idea: the menu **grows out of the spines' current positions** and folds back into them. Mobile uses stacked rows. | Faithful, with the expansion animated from wherever the spines are. |
| 8 | Preloader | Kept, and it **deliberately holds** (`site.loaderHoldMs`, 1.8s) before lifting like a page turn | Adam asked for a moment to breathe before the page begins. It's server-rendered so it covers the first paint, and it's skipped entirely without JS. |
| 9 | Custom cursor: dot plus label | Kept: dot plus label, **fine pointers only**, off under reduced motion, and the native cursor stays visible | It's an accent, not a replacement, so pointer accessibility isn't affected. |
| 10 | Hidden scrollbar | Kept hidden in the horizontal book | The spines act as the progress indicator, as on the reference. |
| 11 | `--surface-muted` was `#8C857A` in the brief | `#6B6459` | The original is 3.4:1 on paper, which fails WCAG AA for small text. The new value is about 5.1:1. |

## Tradeoffs (brief §11)

**Horizontal vs vertical scroll.** Kept horizontal on desktop. The page is a real wide document (native `scrollX`) driven by Lenis, rather than a vertical scroller pinned and translated. That means native focus scrolling, find-in-page and screen-reader virtual cursors all keep working.

Mitigations:
- Full keyboard support: arrows, Page Up/Down, Space and Shift+Space, Home and End.
- Focus is kept out from under the spine stacks.
- The gallery has its own focus scrolling.
- Menu and spine links use hash anchors, and browser back/forward is wired up.
- The vertical layout is used below 1024px and whenever reduced motion is requested.

All acceptance checks pass in horizontal mode. One known limit: hiding the scrollbar removes a familiar affordance. Mitigations are the spines, keyboard support and the Menu.

**Nuxt vs Next.js or Astro.** Nuxt 3, as specified. Nothing fought it. Two things to know:
- Scoped CSS can't use `:global(html.x) .y` (Vue collapses it to `html.x`), so the mode-specific rules are written as `html.is-h .y`.
- The site is a single page in `app.vue`, so there's no Vue Router, and hash navigation is handled in `useBook.ts`.

Astro would ship less JavaScript. The bundle is about 120 KB gzipped, mostly Vue and GSAP.

**Content in code vs a CMS.** Content is typed and isolated in `content/`:
- `copy.ts` holds the verbatim copy.
- `chapters.ts` arranges it into spines and pages.
- `images.ts`, `work.ts` and `config.ts` hold the rest.

Components only read those types. To move to Sanity or Strapi, fetch into the same shapes (for example with `useAsyncData` in `app.vue`) and pass them down. The page-type union in `chapters.ts` doubles as the schema.

**Resend vs a hosted form service.** Resend, through `server/api/contact.post.ts`. Fields are validated on the client and again on the server from the same `contactPaths` config, and the email subject is `[Path] Name via adamwilson site` with reply-to set to the sender.

The rate limit is in memory (5 per IP per 10 minutes), which on Vercel is per serverless instance, so it's a speed bump rather than a wall. For a hard limit, back it with Vercel KV or Upstash.

Switching to Formspree is about an hour: point the drawer's `$fetch` at the Formspree endpoint and delete the server route.

**Placeholder fonts.** Libre Caslon Condensed (display), Instrument Serif (body and italics) and Inter Tight (labels) stand in for Root's licensed Caslon, Editorial and Montreal. They load through `@nuxt/fonts` with `font-display: swap` and metric-matched fallbacks (CLS 0.002).

Title sizing assumes about 0.64em per capital. Licensed fonts will shift metrics, so the auto-fit has slack and the constant is documented in the README.

**Fidelity vs originality.** For the next round, the obvious places to push are:
- The register switch itself (a page-turn wipe between surface and crew, instead of a hard cut).
- A distinct crew typography (condensed sans, flash-lit image treatment).
- Giving the F stories a more physical treatment.

## Performance

Lighthouse mobile (simulated slow 4G), measured on a production build behind brotli compression, which is how Vercel serves it:

| Category | Score |
|---|---|
| Performance | 94 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Detail: FCP 1.5s, LCP 1.8s, TBT about 40ms, CLS 0.002. Speed Index is about 5.8s, which is the deliberate loader hold doing its job.

Without compression (plain `node .output/server/index.mjs`), Performance drops to about 88.

The overlays (menu, lightbox, drawer) load on first use.
