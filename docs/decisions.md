# Decisions and deviations

This round favours fidelity to Root Food's patterns. Everything below is either a tradeoff the brief asked me to settle or a deliberate departure from the reference, recorded so the next round can push further.

## Deviations from Root Food

| # | Root Food | This site | Why |
|---|---|---|---|
| 1 | One accent colour per chapter, applied to type and rules on a constant cream page | **Two registers**, surface (paper, ink) and crew (near-black, flash-white, film grain, tungsten accent), switched per *page* | Brief §6. The registers carry the front-of-house / back-of-house story. Spines keep their chapter's register, so the stack reads as a row of book spines with one dark one. |
| 2 | 4 story chapters plus Connect | **4 story spines plus Connect** (Front of house, The work, Back of house, Now), each holding several pages | The brief's 7 chapters × 80px spines would eat 560px of a 1440px screen. Adam asked for at most 5 spines, preferably 4. Copy order A–J is unchanged. |
| 3 | Rotated split wordmark (ROOT / FOOD), letters at natural spacing | ADAM / WILSON in two vertical columns, **letters spread to equal length**, so ADAM is letter-spaced against WILSON | The names have different lengths. Spreading the letters keeps the two columns balanced and gives the "letter-spaced wordmark" the brief asked for. |
| 4 | Gallery is a draggable 3-column grid; rows drift at different speeds | **A plain grid**: two full rows of seven on desktop, two columns on mobile | Adam found the drifting columns janky and wanted to see the projects together. |
| 5 | Gallery lightbox: Close, caption, vertical filmstrip | Same, plus **Previous / Next buttons, arrow keys, a counter, a focus trap**, and Escape that works even mid-animation | Accessibility. |
| 6 | Contact is plain links (phone, mail, map) | **Four contact paths**, each opening a short form in a right-hand drawer (the Book path hidden behind a flag) | Brief §8. The paths use Root's contact-line typography (48px serif, italic values). |
| 7 | Menu: the bands expand into 5 columns with giant rotated titles | Same idea: the menu **grows out of the spines' current positions** and folds back into them. Mobile uses stacked rows. | Faithful, with the expansion animated from wherever the spines are. |
| 8 | Preloader | Kept, and it **deliberately holds** (`site.loaderHoldMs`, 1.8s) before lifting like a page turn | Adam asked for a moment to breathe before the page begins. It's server-rendered so it covers the first paint, and it's skipped entirely without JS. |
| 9 | Custom cursor: dot plus label | Kept: dot plus label, **fine pointers only**, off under reduced motion, and the native cursor stays visible | It's an accent, not a replacement, so pointer accessibility isn't affected. |
| 10 | Hidden scrollbar | Kept hidden in the horizontal book | The spines act as the progress indicator, as on the reference. |
| 12 | Spines and the menu are cream bands with a hairline rule | **Cookbook spines**: each chapter bound in its own cloth (linen, terracotta, black, olive, oxblood) with foil titles, gilt rules, a numbered roundel and an AW imprint. **The menu is a bookshelf**: the five volumes, plus a few unlabeled ones, stand on a wooden shelf; each flies out of its page spine and back. Agency Confidential is the same binding as a 3D book. | Adam asked for this. Bindings are data in `content/chapters.ts`. |
| 13 | Hover images on bands (cursor-following thumbnail) | Same: a cursor-following chapter image on spine and menu-book hover, clipping open as it settles from 1.5× | This was missing from the first round. |
| 14 | — | **Client logos** beside every passage that names clients, all one ink via CSS masks | Adam asked for this. The copy is untouched; the logos sit beside it as credit grids and on work tiles. |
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

## Logo sourcing

There are 36 logos. Sources are recorded per logo in `content/logos.ts`:

- **Logo grids** always divide evenly (8 → 4×2, 9 → 3×3, 6 → 3×2, 5 → 5×1). The D grid leaves out the acquirers (Cognizant, Li & Fung). UC Berkeley was added to mentoring at Adam's request. Lululemon is its mark alone, and Gemini uses the wordmark.
- **Simple Icons (CC0), 20 logos.** Single-colour by design. OpenAI, Amazon and Cognizant came from older Simple Icons releases.
- **Wikimedia Commons, 5 logos.** Bloomberg, NYSE, Disney, Olympics, and Lululemon (re-traced from a broken PDF-converted file).
- **Official websites, 5 logos.** Antler, The Art Institutes (standing in for Vancouver Art Institute), Li & Fung, Tufts and VFS.
- **Typeset stand-ins, 6 logos (`TODO: Adam`).** Techstars, Atimi, Headstream, RTFKT, UBC and Jungle Scout had no vector I could reach. Jungle Scout's site now shows a "Cobalt" rebrand, which I didn't want to guess at. Swap in official SVGs when you have them.

Every file was normalised the same way: one ink, white artwork inside coloured badges converted to cut-outs (in paint order), and the viewBox cropped to the artwork. Rows size logos by optical area, so wide wordmarks and square marks carry similar weight.

These are third-party trademarks shown to credit clients and partners. Check each brand's usage guidelines before launch.

---

# Update: from book to product-leadership site (2026-11-29)

The site changed purpose. It now shows product and design leadership for founders and hiring managers. Everything above this line describes the book version and is kept as history.

## Calls made with Adam

| Question | Call |
|---|---|
| Logos: download vs typeset placeholders | **Use the actual logos for now** (Adam's call, overriding the brief's "do not download"). Existing files are kept and new ones sourced the same way. Entries without a file render as typeset wordmarks. |
| Loader and custom cursor | **Kept.** The loader's curtain now lifts upward, since there's no page turn any more. The hover images are gone, along with the spines they belonged to. |
| Smooth scrolling | **Kept Lenis**, vertical only, and off under reduced motion. Native touch, keyboard and find-in-page still work. |
| UC Berkeley in mentorship | **Kept** (Adam's call; not in the brief's list). |

## Tradeoffs

**Dropping horizontal scroll.** The page loses its old signature moment and gains clarity, scanability and accessibility, which matter more for hiring managers. The year rail beside the timeline replaces it as the distinctive interaction:

- On desktop it's a sticky column with an ink bar on the active year.
- On mobile it's a sticky horizontal strip under the header.

The book code is deleted rather than hidden.

**Logos.** Adam chose real logos for now, so `content/logos.ts` carries `approved: true` for every file present. The `approved` flag and the wordmark fallback are still in place for the day he swaps in approved files:

- **Simple Icons (CC0):** Nike, Google, Niantic, OpenSea, NBA, NHL, Mercedes.
- **Wikimedia Commons:** Paramount, Universal, GameStop.
- **Official website:** Magic Leap.
- **No vector found, so typeset wordmarks:** Tempur Sealy, Jungle Scout, RTFKT, Techstars LA, Headstream, MoonPay, Ro, ClassDojo, Nooks.

The Olympic rings file is deleted. The wall normalises logos by optical area and puts each in a fixed-height cell, so real or replacement SVGs won't shift the layout.

**Content stays in code.** The data shapes (`Role`, `SideProject`, `Logo`, `ContactPath`) are typed and isolated, ready for a CMS later.

**Count-up.** It only animates the last number in a stat ("0 → $8M" counts the 8). It starts at 88% of the final value, runs 1.1s, skips values under 4 and anything without a number ("Emmy", "Acquired"), and is off under reduced motion.

**Removed anecdotes.** They're deleted from the content files, not just hidden. They'll live on the future book subsite.

**Photo credits.** The brief says to keep the footer as is, with photo credits still `TODO: Adam`, but also that markers never show on screen. The credit line is empty in config, carries a `TODO: Adam` comment, and is hidden until filled in.

## Deleted in this update

- **Components:** SpineBands, ChapterSection, BookPage, ClothBook, WorkGallery, WorkLightbox, HoverThumb, ConnectSection.
- **Content files:** `content/chapters.ts` (copy.ts and work.ts were rewritten).
- **Styles:** `assets/css/spines.css`, all `html.is-h` rules, the `--u`/`--band` tokens.
- **Composable:** `useBook.ts` (replaced by `useSite.ts`).
- **Removed from use:** GSAP ScrollTrigger and Flip.
- **Images:** 37 old stock images, replaced by 6 new stand-ins.
- **Logos:** Olympic rings, Tufts, Yale, UBC, Cognizant, and the typeset stand-in SVGs (Atimi, Techstars, Headstream, RTFKT, Jungle Scout). Typeset placeholders are now rendered by `LogoMark` instead of baked into files.
- **Copy:** the "I love this business" intro, the crews passage, all anecdotes, the "Built with, built for" gallery and grid, chapter names, and "Booking 2027".

## Performance (production build behind brotli, as Vercel serves it)

| Category | Score |
|---|---|
| Performance | 97–98 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Detail: FCP 0.8s, LCP about 2.4s (the loader hold), CLS 0.005.

## Round 5: bringing the personality back (2026-11-30)

Adam's feedback was that the rebuild had the right copy but felt like a template. He picked the dramatic hero and editorial layouts, and asked to replace the standard 50/50 splits with something more distinctive.

- **Hero:** full-bleed photo, with ADAM / WILSON as giant letter-spaced columns running up both sides (across the top and bottom on mobile). They grow in letter by letter after the loader. This departs from the brief's "name left, portrait right" at Adam's request.
- **Positioning:** the statement is set in staggered, indented lines nearly edge to edge, and the paragraph hangs off the right with its closing clause in italic. No two equal columns.
- **Work cards** are editorial spreads alternating two asymmetric compositions on a 12-column grid:
  - A: photo left, oversized headline right.
  - B: text left, photo dropped lower on the right.
  - Both have full-width stat figures. Each role has a new photo slot (`role-*` in `content/images.ts`, stock stand-ins). On mobile the photos alternate sides at 78% width.
- **Section headlines are oversized:** WORK at 22vw, LET'S TALK. edge to edge, and "Those I've cooked with." right-aligned.
- **Built on the side:** SKINNER leads large on the left, Lyminal drops lower on the right, and Plated sits offset beneath. No three equal cards.
- **The chef part:** the photo runs wide (8 of 12 columns), the text panel overlaps its edge, and the pull quote breaks out large across the photo's foot.

The copy is still verbatim and the no-chapters rule still stands. Lighthouse (production, brotli): Performance 95, Accessibility 100, Best Practices 100, SEO 100. CLS is 0.001. Speed index reflects the loader hold.
