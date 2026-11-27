# Adam Wilson — Product chef.

Single-page personal site. It reads like a book: on desktop you scroll sideways through chapters, and each chapter's spine travels from the right edge to the left as you read. On phones, and for anyone who prefers reduced motion, it's a normal vertical page.

Built with Nuxt 3 (SSR), GSAP (ScrollTrigger, SplitText, Flip) and Lenis. Deploys to Vercel.

## Run it

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

The site runs at http://localhost:3000. The other scripts are:

| Script | What it does |
|---|---|
| `npm run build` | Production build (`.output/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | `vue-tsc` via `nuxi typecheck` |
| `npm run format` | Prettier |

## Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Contact forms | From resend.com. Without it the forms show a "not connected yet" error. |
| `CONTACT_TO_EMAIL` | Contact forms | The inbox that receives submissions. |
| `CONTACT_FROM_EMAIL` | Contact forms (optional) | A sender on a domain you've verified in Resend, e.g. `Adam Wilson site <site@yourdomain.com>`. Falls back to Resend's test sender, which only delivers to the Resend account owner. |
| `ENABLE_BOOK_PROPOSAL` | Book contact path | `true` shows the "Book (editors)" path. It's read at build time for the page and at runtime by the API, so redeploy after changing it. |
| `SITE_URL` | Meta tags | The canonical URL, used for Open Graph. |

## Deploy (Vercel)

1. Import the GitHub repo in Vercel. The framework is detected as Nuxt and no build settings need changing.
2. Add the environment variables above under Project → Settings → Environment Variables, for both Production and Preview.
3. Every push builds a preview, and `main` deploys to production.

## Where things live

```
content/            ← everything editable, typed, no components touched
  copy.ts           verbatim copy (sections A–J + hero)
  chapters.ts       the chapter map: spines, page order, page types, registers
  images.ts         image manifest (id, alt, ratio, art-direction note, src)
  work.ts           the work gallery items
  config.ts         site meta, socials, footer, venture links, contact paths and fields
assets/css/
  tokens.css        fonts, colours, motion and layout tokens (swap fonts/colours here)
  base.css          reset, utilities, vertical-flow rules
components/         Hero, ChapterSection, BookPage (all page types), SpineBands,
                    SiteHeader, MenuOverlay, WorkGallery, WorkLightbox,
                    ConnectSection, ContactDrawer, AppLoader, AppCursor, MediaImage
composables/
  useBook.ts        layout mode, Lenis, keyboard, chapter navigation and history, overlay locks
  useReveal.ts      entrance animations and parallax
  useFocusTrap.ts   focus handling for the menu, lightbox and drawer
server/api/contact.post.ts   form delivery via Resend (honeypot and rate limit)
docs/teardown/      Root Food study (screenshots are gitignored; scripts regenerate them)
docs/decisions.md   tradeoffs and deviations from the reference
```

## Swapping things

**Images.** Every slot currently shows a stock stand-in from `public/images/stock/<id>.jpg`. These are Unsplash-licensed photos via Lorem Picsum, chosen for mood, not meaning. To use a real photo:

1. Put it in `public/images/`.
2. Set `src` on its entry in `content/images.ts`, for example `src: '/images/hero-portrait.jpg'`.
3. Keep `ratio` matched to the photo and write real `alt` text.

Setting `USE_STOCK = false` in that file shows the labeled art-direction placeholders instead. Replace `public/og.png` (1200×630) and `public/favicon.svg` too.

The menu thumbnails (`thumb-01`…`thumb-05`) double as the hover images that follow the cursor over the spines and the menu books.

**Logos.** Client and partner logos live in `public/logos/<slug>.svg` and are listed with their source in `content/logos.ts`. They're drawn through a CSS mask, so every logo takes the surrounding text colour and they stay uniform in both registers. The rows that use them are defined in `content/config.ts` (`clientsA`, `clientsD`, `partners`, `mentorship`, `lyminalPartners`) and on each work item in `content/work.ts`.

To add or replace a logo, drop in an SVG and add its slug and aspect ratio to `content/logos.ts`. Single-colour SVGs work best. A logo drawn as white artwork on a coloured badge has to be converted so the white becomes a cut-out first; see the commit history for the script that did this.

**Spine bindings.** Each chapter's cloth and foil colours are set by `binding` in `content/chapters.ts`. The spine styles are in `assets/css/spines.css`.

**Copy.** Edit `content/copy.ts`. To change which copy appears on which page, or the order of pages, edit `content/chapters.ts`.

**Chapter names and groupings.** Edit `content/chapters.ts`: `name` (on the spine and in the menu), `title` (the giant heading lines), `pages`, and `register` per page (`surface` or `crew`). Titles auto-fit, but very long words get small, so prefer two short lines.

**Fonts.** The free Google stand-ins are set in `nuxt.config.ts` (the `fonts.families` list) and referenced by three variables in `assets/css/tokens.css`. To use licensed fonts:

1. Put the files in `public/fonts/`.
2. Add `@font-face` rules to `tokens.css`.
3. Change `--font-display`, `--font-serif` and `--font-sans`.
4. Remove the Google entries from `nuxt.config.ts`.

The giant titles assume about 0.64em per capital in the display face. If a new face is wider or narrower, adjust the `0.64` in `ChapterSection.vue` and `MenuOverlay.vue`.

**Colours.** Change the `--surface-*` and `--crew-*` variables in `tokens.css`. Keep text contrast at WCAG AA or better (4.5:1 for small text).

**Loading screen.** Set `site.loaderHoldMs` in `content/config.ts`. It's a deliberate pause before the page begins.

**Contact paths and fields.** Edit `contactPaths` in `content/config.ts`. The form and the server validation both read from it.

## Accessibility notes

- Desktop is a real wide document, not a pinned page. Find-in-page, screen readers and Tab all work. Keyboard: arrows, Page Up/Down, Space, Home and End move through the book. Focused elements are brought out from under the spines, and gallery tiles are scrolled into view.
- `prefers-reduced-motion: reduce` switches to the vertical layout with no animation.
- The menu, lightbox and contact drawer are modal dialogs that trap focus, close on Escape and return focus to whatever opened them.
- All copy is server-rendered. Animations only hide content after JavaScript runs, so without JS everything is visible.
