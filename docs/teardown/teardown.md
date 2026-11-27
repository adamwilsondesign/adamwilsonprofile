# Root Food teardown

Reference: https://root-food.com/ (ET Studio). Captured 2026-11-27 with Playwright (Chromium) at 1440×900 desktop and 390×844 mobile. All measurements come from computed styles and bounding boxes on the live site. Nothing here is copied source. It's a record of patterns to rebuild from scratch.

Screenshots are in `docs/teardown/screens/`. That folder is **gitignored**, because the screenshots contain Root Food's photography and the acceptance checklist says none of their images can be in the repo. Re-run the scripts in `docs/teardown/scripts/` (`node docs/teardown/scripts/sweep.js`, `interact.js`, `grid2.js`) to regenerate them.

---

## 1. Architecture at a glance

- Nuxt 2-era markup (`#__nuxt > #__layout > #app`), Prismic for images, Lenis (`html.lenis.lenis-smooth`), GSAP-driven transforms, Swiper (only for the gallery strip).
- **Desktop is a real horizontal document**, not a pinned vertical scroller: `main` is 26,423px wide and 900px tall. `documentElement.scrollWidth` is 26,423 and `scrollHeight` equals the viewport. Lenis turns vertical wheel input into horizontal travel **1:1** (wheel `deltaY: 500` gives `scrollX += 500`; `deltaX: 500` gives the same). There's no snapping. Travel is smooth with Lenis' default lerp easing.
- Top-level children of `main`:
  - `.hero` (1438 wide, 1120 visible content plus overlap)
  - `.content`, which holds the chapter `section`s laid out in a row
  - `.bands`, the right-edge stack of chapter spines (see §4)
  - `.overlay`, the menu and gallery backdrop
  - `.chapter-thumbnails`, a cursor-following thumbnail used in the menu
- There's also a custom cursor: a 20px solid dot in the chapter accent colour, plus an uppercase text label (`.cursor__text`) for things like dish names.
- There's a preloader: a centred 760px uppercase `ff-alt` line that resolves before the hero reveals.

## 2. Layout grid and panel widths (desktop 1440×900)

Every panel is **full viewport height (900)**. Widths vary by panel type, so the track reads like a sequence of spreads instead of a uniform carousel.

| Unit | Value |
|---|---|
| Band (chapter spine) width | **80px** |
| Visible content window | 1440 − (bands stacked left + right) |
| Column module | ~219px (`col-2` = 219px; the hero tagline and copyright both sit in a 219px centred column) |
| Header inset | Menu at x≈45 from the content edge, y≈45; Connect right-aligned with the same inset |
| Text measure, small body | 338–383px |
| Text measure, large body | 576px |

### Panel types (the vocabulary to rebuild)

| Class | Width | Composition |
|---|---|---|
| `intro` | 750px (1460–1509 for the first sections, which hold extra copy) | Padding is 107px right, 179px left. Pull-quote paragraph (17px serif) at top, y≈160. A **Chapter / 002 / Two** label row at y≈482, set as left / centre / right in three columns. A **giant uppercase display title** below at y≈554, 288px tall. |
| `media` | 1024 (also 754 or 758) | Full-bleed image, full height. The image wrapper is about **110% oversized** (1126×990 inside a 1024×900 window, offset −45px) and drifts as you scroll (parallax). |
| `media-caption` | 1006px | Padding 214px each side. Image is 576×384 (3:2) top-aligned at y=0, then a 12px uppercase caption heading at y≈504, then a 576px body paragraph. |
| `media-caption.is-shifted` | 579px | Image is 457×305 (3:2), **shifted left so it overlaps the preceding full-bleed media panel** (x is −106 relative to the panel). Heading and body (338px wide) sit at y≈570, offset 122px right. This overlap is the signature "image plus captioned image" spread. |
| `media.is-boxed` | 1030–1091px | Image is 1091×728 (3:2), vertically centred with about 119px top and bottom padding. It overhangs the left padding a little (negative x offset). |
| `text.is-large` | 576px | One block of large serif body (29px / 32–36px line height), mixed roman and italic. |
| `grid` | 1173px | The dish gallery (see §7). |
| `contacts` | 1333px | The final chapter (see §8). |

### Image aspect ratios used
- Full-bleed media: about **1.14:1** (1024×900); narrow variant about 0.84:1 (754×900)
- Captioned and boxed images: **3:2**
- Gallery tiles: **1:1** (259×259)
- Hero: full-bleed cover behind the wordmark, oversized to 1584×990 for parallax

### Chapter sequence and widths
| Chapter | Section width | Panel sequence |
|---|---|---|
| Hero | 1438 | Giant split wordmark over a full-bleed photo |
| 01 Why | 4476 | intro (wide), media, media-caption shifted, media boxed |
| 02 Who | 5311 | intro, media, media-caption, media (narrow), media-caption shifted, media boxed |
| 03 What | 6489 | intro (wide), media, media-caption shifted, media boxed, text large, **grid** |
| 04 How | 7376 | intro, media, media-caption, media, media-caption shifted, media boxed, text large, media, media-caption small |
| 05 Connect | 1333 | contacts |

## 3. Type system

Root Food uses three licensed families. The proposed free stand-ins are marked ⓖ (Google Fonts).

| Role | Root Food family | Size / line height | Tracking | Case | Proposed ⓖ |
|---|---|---|---|---|---|
| Hero wordmark | **Caslon** (condensed, high-contrast display serif) | **432px** / 432 per glyph, stacked vertically ROOT on the left, FOOD on the right, rotated 90° | normal | upper | **Libre Caslon Condensed** (fallback: Bodoni Moda at condensed widths) |
| Chapter display title (intro) | Caslon | **288px** / 288 (Connect is 234 / 288) | normal (`sp-70` utility) | upper | Libre Caslon Condensed |
| Band giant title (menu spines) | Caslon | 180px / 180 | normal | upper | Libre Caslon Condensed |
| Nav, labels, captions, chapter index ("Chapter", "001", "Menu", "Connect") | **Montreal** (PP Neue Montreal-style grotesk) | **12px** / 12–13.2 | normal (`sp-35` on caption headings) | upper | **Inter Tight** (fallback: Hanken Grotesk) |
| Body, small (pull quote, intro) | **Editorial** (PP Editorial New-style narrow serif), with an **Editorial Italic** companion | **17.1px** / 18.8–21.4 | normal | sentence | **Instrument Serif** (has a true italic) |
| Body, large (`text.is-large`, Who and How lead paragraphs) | Editorial and Editorial Italic | **29.25px** / 32.2–36.6 | normal | sentence | Instrument Serif |
| Contact lines ("Phone —", "Instagram") | Editorial and Editorial Italic | **48.6px** / 48.6 | normal | sentence; links in italic | Instrument Serif |

Notes:
- **Italic is used as emphasis inside paragraphs.** Key phrases are set in Editorial Italic mid-sentence, and links are italic too. Adam's copy should keep this as an optional emphasis tool, not something I invent.
- Body text is split into `.word` spans (for the stagger reveal) and display titles into `.char` spans (for the per-glyph reveal).
- On mobile the hero wordmark sits horizontally (ROOT above FOOD) at **187px**, chapter titles are about 173px, and the body stays at 12–17px.

## 4. The bands (chapter spines): the key structural device

This is the most distinctive pattern and the one the brief undersells.

- One **80px-wide vertical band per chapter**, full height, with a 1px left border in the current accent colour.
- Each band shows the **chapter number at the top** (`01`, 12px, y≈50) and the **chapter name rotated 90° at the bottom** (`WHY`, reading upward, y≈840).
- **Upcoming chapters stack at the right edge.** At the hero, bands 01–04 occupy x 1120–1440. **Completed chapters stack at the left edge.** As you scroll into a chapter, its band travels from the right stack to the left stack and becomes sticky. The result is a book whose spines move from one side to the other as you read.
- Connect's band (05) isn't in the right stack. It appears as a fixed band on the contacts section.
- All band text and borders take the **current chapter's accent colour**, and the colour changes as you cross chapters.
- **The menu is the bands expanding.** Opening it widens all five bands to 288px (1440 ÷ 5) to fill the screen, each showing its giant rotated chapter title (180px Caslon, reading upward) and a 168×208 thumbnail. Hovering a band reveals a cursor-following 219×219 chapter thumbnail (`.chapter-thumbnails`), whose image scales from 1.5 to 1 over 1.5s. "Close" sits top right in place of "Connect".

## 5. Persistent header

- **Hero:** "MENU" top-left, a 3-line centred tagline (12px uppercase, 219px column), and "CONNECT" on the right, in cream over the photo. "© 2026" is centred at the bottom.
- **Each section** has its own `.section-nav` whose inner element is `position: sticky`. That keeps "MENU" pinned 45px from the left edge of the current content window and "CONNECT" at the right edge of the content window, so they sit between the band stacks rather than at the viewport edges. They take the chapter's accent colour.
- **Mobile:** "MENU" and "CONNECT" become **pill buttons** (rounded, with a translucent blurred grey background) fixed at the top corners.

## 6. Colour

| Token | Value | Use |
|---|---|---|
| Paper | `#FAF6E7` (rgb 250 246 231) | Body and section background everywhere |
| Ink dark | `#1A120B` (rgb 26 18 11) | Gallery lightbox background, tile backing squares, dark UI |
| Menu ink | `#687D79` | Band and menu text in menu state |
| 01 Why accent | `#D6956D` (terracotta) | All text, borders and cursor dot in chapter 01 |
| 02 Who accent | `#7D9BAF` (dusty blue) | |
| 03 What accent | `#D66B58` (vermilion) | |
| 04 How accent | `#647C67` (sage) | |
| 05 Connect accent | `#9A8570` (taupe) | |
| Hero text | Paper on a darkened photo | |

**Root Food never changes the background per chapter.** It stays paper throughout, and only the **accent colour of the type and rules** changes. That matters for our two-register system: Adam's "crew" register (dark ground) is a bigger departure than "one colour per chapter" suggests. See the open question below.

## 7. The gallery ("Click to expand")

**Collapsed state** (inside chapter 03, a 1173px panel):
- Three columns of square 259px tiles at x≈399, 757 and 1115, with a column gap of about 99px.
- The columns are offset vertically from each other and **move at different speeds (parallax per row)** as you scroll horizontally.
- The grid is taller than the viewport (2763px) and can also be **dragged** (`cursor: grab`).
- A pill-shaped "CLICK TO EXPAND" hint (12px uppercase, 1px outline) sits bottom-centre.
- Hovering a tile shows its dish name in the custom cursor label.

**Expand (FLIP), sampled at 80 / 200 / 350 / 500 / 700 / 1000 / 1500 ms:**
1. On click, a **dark (`#1A120B`) backing square grows out from behind the tile** (by about 350ms it's about 375px around a 268px image). Every tile has this `__back` element.
2. The backing then expands to **fill the viewport**, and the image FLIPs from its tile position to a large centred view (about 934×536, around 3:2 here).
3. The final lightbox has "CLOSE" centred at the top (12px uppercase, cream), a centred one-to-two-line caption (17px Editorial, cream) below the image, and a **vertical filmstrip of thumbnails on the right edge** (120px wide, grayscale, with the active one in colour) for jumping between items.
4. The whole sequence settles in about 1.0–1.2s with expo-out easing. Lenis is stopped while it's open (`lenis-stopped`), and `html.is-gallery-open` is set.
5. Close reverses the sequence back into the grid tile.

## 8. Connect chapter

- A 1333px section: the fixed 05 band, then the **giant "CONNECT" title** (234px Caslon) running across the top and bleeding off the left edge.
- On the left, under the title, sits a 17px body paragraph (privacy and approach) followed by the footer meta: "Privacy Policy — Cookie Policy", photo credits ("Photo By … — …") and the VAT number, all in 17px serif.
- On the right, top: a 2-line 12px label "FOLLOW US / ON SOCIAL MEDIA", then *Instagram* and *LinkedIn* in 48px italic.
- On the right, bottom: a 2-line label "HERE WE ARE / GET IN TOUCH", then "Phone — *+39…*", "Mail — *contact@…*" and "Map — *From Italy to the World*" at 48px, roman label plus italic value.
- There are **no forms**. Contact is direct links only. Adam's four contact paths with forms are a deliberate addition.

## 9. Motion

Every eased tween uses **`cubic-bezier(0.19, 1, 0.22, 1)` (expo-out)**.

| Element | Animation | Timing (measured) |
|---|---|---|
| Display title characters | `scaleY` 0 → 1 per character, transform-origin at the bottom, so glyphs "grow up" from the baseline | Starts about 200ms after entering the viewport and settles at about **1.0s**, with a small per-character stagger |
| Body words | `translateY` about 20px → 0, staggered by word, inside overflow-hidden lines | About **1.2–1.4s** to settle, starting immediately |
| Label lines ("Chapter", "001", "One") | Line-mask slide up | Same family as body words |
| Images | Oversized wrapper (110%) with horizontal **parallax drift** tied to scroll, plus `scale(1.05)` resting | Continuous, scroll-linked |
| Hero background | Oversized (110%) and parallax | Scroll-linked |
| Menu open | Bands widen 80 → 288px, giant titles reveal, then the band thumbnail rotates or slides in | Thumbnails 1.0s, cursor thumbnail 0.75s with image scale 1.5s |
| Gallery expand | Backing square grows, then a FLIP to fullscreen | About 1.0–1.2s total |
| Cursor | Dot scales 0 → 1 on enter; label slides from the dot | Fast, about 0.3s |

Animation reveals fire **once** (`data-observe="once"`).

## 10. Mobile (390×844)

- **Vertical document** (scrollHeight 22,348). There are no bands and no horizontal track.
- Hero: full-screen photo with "ROOT" across the top and "FOOD" across the bottom at 187px, set horizontally. The tagline sits centred in the middle.
- MENU and CONNECT are fixed **pill buttons** in the top corners with a translucent backdrop.
- Each chapter: the "Chapter / 001 / One" label row in three columns, then the giant title (173px) horizontally, then images at full width or inset at about 75% width alternating left and right, with paragraphs between them in 12px uppercase heading plus 17px serif body. The large-text blocks keep a big serif (about 24px).
- Gallery: a horizontal swipe strip of tiles plus the "CLICK TO EXPAND" pill.
- **Mobile menu**: a vertical stack of rows, each with the chapter label row and a giant chapter title ("WHY", "WHO", "WHAT"…) set horizontally, plus "CLOSE" and "CONNECT" pills.
- Connect: the giant title, the paragraph, socials, and contact lines stacked, followed by an "INFO" footer block.

## 11. Screenshot list (`docs/teardown/screens/`)

**Desktop 1440×900**
- `desktop-00-hero.png`: hero with the split wordmark and the band stack at right
- `desktop-01-x1000.png` … `desktop-23-x24665.png`: 23 frames sweeping the whole track roughly every 1100px (chapters 01–04, the gallery, Connect). Key frames:
  - `-01-x1000`: the 01 band leaving the right stack, with "Chapter / W" entering
  - `-03-x3200`: the shifted captioned image overlapping the full-bleed media
  - `-05-x5400`: the Who intro (quote, label row, giant WHO)
  - `-15-x16400`: the gallery grid next to the How intro
  - `-23-x24665`: Connect, with all five bands stacked left
- `desktop-menu-open-150ms/400ms/800ms/1600ms.png`: the menu opening sequence (the bands expand into five columns)
- `desktop-menu-hover-chapter.png`: menu with the cursor thumbnail
- `desktop-gallery-collapsed.png`, `desktop-gallery-hover.png`
- `desktop-gallery-expand-80ms … 1500ms.png`: FLIP expand frames, from the backing square growing to the fullscreen lightbox
- `desktop-gallery-after-close.png`

**Mobile 390×844**
- `mobile-00-hero.png`, then `mobile-01-y844.png` … `mobile-22-y22159.png`: the full vertical sweep
- `mobile-menu-open.png`

## 12. Implications for the Adam Wilson build

1. **The bands are the book metaphor.** The spec mentions a "numbered chapter index in the menu". On Root it's more than that: the persistent spines move from right to left as you read, and the menu is those same spines expanded. I'll rebuild this as the core navigation device, with seven chapter bands for Adam.
   - Seven bands × 80px = 560px of chrome, which is too much at 1440. **Proposal:** shrink the bands to 56–64px each, or show only the next 3 upcoming bands in the right stack. I'll pick one in Phase 2 and record it in `decisions.md`.
2. **Colour is accent-per-chapter on a constant paper ground.** The two-register plan (surface paper and crew near-black) is a larger visual move. It works with the bands: the bands keep their paper or ink ground, and the content window flips register at chapter boundaries. I'll implement it as specified and record it as deviation #1.
3. **Panel vocabulary to rebuild:** intro (label row plus giant title plus pull quote), full-bleed media (oversized and parallax), media-caption, media-caption shifted (the overlap spread), media boxed, text large, grid, contacts. Chapter 04's F stories map naturally onto media-caption and text-large panels.
4. **The gallery lightbox includes a filmstrip and captions,** which suits the 14 work items (title, year and caption in the lightbox, filmstrip to step through). It will also get arrow-key navigation.
5. **Root's contact is plain links.** Adam's four form paths will use the same type scale (48px italic path names, as in Root's contact lines), opening an inline drawer.
6. **The custom cursor and preloader** are part of Root's feel. I'll include the cursor dot plus label (desktop and fine pointers only, off for reduced motion) and a short preloader that never blocks content for SSR or Lighthouse.
