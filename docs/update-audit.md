# Update audit: from book to product-leadership site

Audited 2026-11-29 against branch `claude/wizardly-hawking-f5q0hp`, which is the build live at https://adamwilsonprofile.vercel.app/ (the repo has no `main` branch). "Before" screenshots of the live site are in `docs/update-audit/before/`: 11 at 1440×900 and 12 at 390×844.

## 1. Framework and how motion is wired

| Area | Today |
|---|---|
| Framework | Nuxt 3.21 (SSR), single page in `app.vue` (no router), TypeScript strict |
| Runtime deps | `gsap` 3.15 (core, ScrollTrigger, SplitText, Flip), `lenis` 1.3, `resend` 6.40 |
| Dev deps | `@nuxt/fonts`, `@nuxt/image`, `@nuxt/eslint`, eslint, prettier, typescript, vue-tsc, @types/node |
| Deploy | Vercel, auto-detected Nuxt preset, `nitro.compressPublicAssets` |
| Fonts | Libre Caslon Condensed (display), Instrument Serif (body), Inter Tight (labels), via `@nuxt/fonts`, tokens in `assets/css/tokens.css` |

**Scroll and animation:**

- **`composables/useBook.ts` is the core of the book.**
  - It sets the mode. `html.is-h` means horizontal: desktop at 1024px or wider, with no reduced-motion preference.
  - It creates Lenis with `orientation: 'horizontal'`, which turns vertical wheel input into horizontal travel.
  - It drives everything from the GSAP ticker.
  - It also handles: book keyboard keys, keeping focus out from under the spines, chapter navigation with history (`go`, `scrollToId`, the `data-anchor="end"` special case), overlay locks, and the shared `unitPx()`/`bandPx()` layout unit.
  - An inline head script in `app.vue` adds `is-h`, `js` and `is-loading` before first paint, and turns off scroll restoration.
- **`composables/useReveal.ts`**: SplitText reveals (title characters, masked text lines, media) fired by IntersectionObserver, plus horizontal-only ScrollTrigger parallax.
- **Horizontal-only CSS** is spread through every component as `html.is-h …` rules. The layout unit `--u` and the spine width `--band` live in `tokens.css`.

## 2. Where content lives, and what renders it

| File | Holds | Rendered by |
|---|---|---|
| `content/copy.ts` | Hero; copy blocks A–J (incl. the F anecdotes); `firstsSetList` | via `chapters.ts` |
| `content/chapters.ts` | The 4 chapters + Connect: names, `binding` (cloth/foil), `thumb`, `pages[]` (12 page types) | `ChapterSection.vue` → `BookPage.vue` |
| `content/images.ts` | Image manifest (id, alt, ratio, note, `src`), `USE_STOCK` stock fallbacks in `public/images/stock/` | `MediaImage.vue` (placeholder or `<NuxtImg>`) |
| `content/work.ts` | 14 gallery items (title, meta, year, caption, logos) | `WorkGallery.vue`, `WorkLightbox.vue` |
| `content/logos.ts` | 37 logo entries (name, aspect, source) | `LogoMark.vue`, `LogoRow.vue` |
| `content/config.ts` | Site meta, loader hold, socials, footer, venture URLs, logo lists, contact paths and fields | everywhere |

## 3. Book and chapter elements, all to be removed

- **"Chapter / 00X / One…" label rows and giant chapter titles**: `ChapterSection.vue` (intro page).
- **Chapter spines** (cloth-bound, pinned left and right as you scroll): `SpineBands.vue` and `assets/css/spines.css`.
- **Menu bookshelf**: `MenuOverlay.vue`. The volumes fly out of the spines, numbered roundels, filler books, plank.
- **Hover thumbnails** that follow the cursor over spines and books: `HoverThumb.vue`, plus the `thumb-01…05` manifest slots.
- **Horizontal track**: `useBook.ts` (Lenis horizontal, keyboard, focus scrolling, `data-anchor`), every `html.is-h` rule, the `--u`/`--band` tokens, `.track` flex, the hidden scrollbar.
- **Header riding the gap between the spine stacks**: `SiteHeader.vue`.
- **Panel types built for the book** (`BookPage.vue`): intro, media, mediaCaption (shifted), boxed, text, line, setList, story, logos, venture, book, gallery.
- **Agency Confidential as a 3D cloth book**: `ClothBook.vue`.
- **Root-style extras**: the custom cursor (`AppCursor.vue`) and the page-turn loader wipe (`AppLoader.vue`). See open question 2.
- **Book language in copy and config**: chapter names ("Front of house", "Back of house", "Now"), the `binding` data, "Contents", the "AW" imprint, the `docs/teardown/` reference (that's documentation only and can stay).

## 4. Current sections mapped to the new page

| Current (live) | New | Action |
|---|---|---|
| Header: Menu / Connect riding between spines, plus spines as a chapter index | Sticky header: wordmark · Work · Side projects · About · Contact, active underline, progress line; Menu below 1024px | **Replace** |
| Menu: bookshelf of chapter volumes | Plain typographic index: 4 links large + LinkedIn, Instagram, Get in touch | **Replace** |
| Hero (ADAM / WILSON over a full-bleed photo) | §1 Hero: name and lines left, portrait placeholder right | **Keep, re-lay out**. Copy is identical. |
| 01 Front of house: A "I love this business" + client logo grid | n/a | **Delete** (intro and its logo grid) |
| 01 Front of house: B, the farm/rodeo/Red Seal/injuries origin | §6 The chef part (new copy, crew register, pull quote kept) | **Move and rewrite** to the brief's copy |
| 02 The work: C (studio and firsts set list) | §4 Atimi card (firsts list) | **Move** into the Atimi card |
| 02 The work: D (companies) + "Built with, built for" logo grid | §2 Logo wall + §4 timeline cards | **Replace** |
| 02 The work: 14-tile gallery + lightbox | n/a | **Delete** (`WorkGallery.vue`, `WorkLightbox.vue`, gallery data) |
| 03 Back of house: E (crews passage), F (four anecdotes), "None of that is in the case study" | n/a | **Delete entirely**, from content files too (Bangkok, Soho, Mustang, sixty-day threat) |
| 04 Now: G (Lazer) + partner logos | §4 Lazer card | **Move** into the timeline |
| 04 Now: H (mentorship) + mentoring logos | §7 Mentorship (new one-liner + logo row) | **Keep, update**. Berkeley isn't in the new list (see open question 4). |
| 04 Now: I "After service" + SKINNER / Lyminal / Plated panels | §5 Built on the side (3 cards, new copy, stats, links) | **Replace** |
| 04 Now: J Agency Confidential (3D book panel) | §8 Slim banner, small cover placeholder | **Replace** |
| 05 Connect: giant title, 3 paths incl. "Booking 2027", socials, footer | §9 Contact: "Let's talk." + Get in touch / Speaking / Advisory, socials | **Replace**. Paths are reconfigured (below). |
| Footer (inside Connect) | Footer | **Keep**: name, "Product chef.", photo credits `TODO: Adam`, privacy, © |
| Loader (1.8s hold + page-turn wipe) | n/a | See open question 2 |

New sections with no current equivalent: §3 Positioning, §4 the timeline with year rail and stat cards.

## 5. Forms, environment and tokens

**Contact form:**

- `components/ContactDrawer.vue` builds its fields from `contactPaths` in `content/config.ts`.
- It posts to `server/api/contact.post.ts`, which:
  - validates against the same config;
  - has a honeypot field (`website`);
  - rate-limits to 5 per IP per 10 minutes (in memory);
  - sends through Resend with `[Path] Name via adamwilson site` as the subject and reply-to set to the sender.
- The book path is rejected server-side unless `ENABLE_BOOK_PROPOSAL=true`.
- Current paths are `speaking` (note "Booking 2027."), `press`, `advisory` and `book` (flagged).
- **New paths:**
  - `contact` ("Get in touch"): name, email, company, message.
  - `speaking`: without the note.
  - `advisory`: unchanged.
  - `book`: still behind the flag.
  - `press` folds into `contact`.

**Environment variables:**

| Variable | Notes |
|---|---|
| `RESEND_API_KEY` | |
| `CONTACT_TO_EMAIL` | |
| `CONTACT_FROM_EMAIL` | Optional |
| `ENABLE_BOOK_PROPOSAL` | Build flag for the page, runtime check for the API |
| `SITE_URL` | |

All of these are documented in `.env.example` and the README.

**Register tokens** (`assets/css/tokens.css`):

| Register | Background | Ink | Muted | Line | Accent |
|---|---|---|---|---|---|
| Surface | `#f4f1ea` | `#161513` | `#6b6459` (darkened from the original brief for AA) | `rgb(22 21 19 / .22)` | — |
| Crew | `#121110` | `#f2efe8` | `#a8a299` | — | `#d9a35b` (tungsten) |

Grain is the `.grain` class in `base.css`. The tokens and type system stay as they are.

## 6. What survives the update

- `MediaImage.vue` + `content/images.ts`, with new slots: a hero portrait at a portrait ratio, the chef-part photo, three side-project images, the book cover.
- `ContactDrawer.vue`, `useFocusTrap.ts`, the server route.
- `LogoMark.vue` mask rendering (CSS mask, optical sizing). Its role changes; see open question 1.
- Tokens, fonts, SEO setup, `robots.txt`, favicon and Open Graph placeholders.
- Reveal helpers, in a simpler vertical-only form.

**Likely removals:**

- The `lenis` dependency. Native vertical scroll does the job, keeps `position: sticky` simple for the year rail, and is the most accessible option.
- GSAP Flip, ScrollTrigger (the year rail and active section can use IntersectionObserver) and `spines.css`.
- These components: `SpineBands`, `ChapterSection`, `BookPage`, `ClothBook`, `WorkGallery`, `WorkLightbox`, `HoverThumb`.
- The 14 gallery stock images and the chapter thumbnails.

## 7. Open questions for Adam (blocking only where noted)

1. **Logo files (blocking).** The brief says not to download logos and to render text wordmarks until Adam supplies approved SVGs. The repo already has 37 SVGs I downloaded and normalised last round, including the Olympic rings.
   - **Recommendation:** delete them all, including the rings. `content/logos.ts` becomes `{ name, file, approved: false }` for every logo, and the site renders typeset wordmarks with normalised optical height. Adam's approved files then drop in one by one.
   - The alternative is to keep the existing files and pre-mark some as approved. That contradicts "do not download logos from the web", so I won't do it unless Adam says so.
2. **Loader and custom cursor.** §7 limits motion to reveals, the logo drift, the rail, and "More". Adam asked for the 1.8s loading hold in an earlier round.
   - **Recommendation:** remove the custom cursor and hover images. Keep a short, plain loading hold (fade, no page-turn wipe), or drop it entirely if he prefers.
3. **Lenis.** I'd remove it and use native scroll; the trade-off is losing smoothed wheel scrolling. Worth flagging, but I'll proceed with removal unless Adam objects.
4. **UC Berkeley** was added to mentorship last round at Adam's request. The new list omits it, so I'll follow the new list unless told otherwise.
5. **Stock photos.** The hero portrait, chef-part photo, side-project images and book cover will use stock stand-ins as before (Unsplash licence via Picsum). New slots get new stand-ins chosen by mood.
