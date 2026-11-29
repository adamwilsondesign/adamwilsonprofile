# Adam Wilson, Product chef

A single-page site for Adam Wilson, product and design leader. It's one vertical scroll with a sticky header (Work · Side projects · About · Contact). The main navigation moment is the year rail beside the work timeline.

Built with Nuxt 3 (SSR), GSAP (SplitText for reveals) and Lenis (smooth wheel scrolling). Deploys to Vercel.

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
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `vue-tsc` via `nuxi typecheck` |
| `npm run format` | Prettier |

## Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Contact forms | From resend.com. Without it the forms show a "not connected yet" error. |
| `CONTACT_TO_EMAIL` | Contact forms | The inbox that receives submissions. |
| `CONTACT_FROM_EMAIL` | Contact forms (optional) | A sender on a domain you've verified in Resend. Falls back to Resend's test sender. |
| `ENABLE_BOOK_PROPOSAL` | Editors' path | `true` shows the "Book" contact path. It's read at build time for the page and at runtime by the API. Keep it `false` for now. |
| `SITE_URL` | Meta tags | Canonical URL for Open Graph. |

## Deploy (Vercel)

1. Import the repo in Vercel. Nuxt is auto-detected.
2. Add the environment variables above under Project → Settings → Environment Variables, for both Production and Preview.
3. Every push builds a deployment.

## The page, top to bottom

| Section | Component | Content |
|---|---|---|
| Header | `SiteHeader.vue` (+ `MenuOverlay.vue` below 1024px) | `content/config.ts` → `nav`, `socials` |
| Hero | `HeroSection.vue` | `content/copy.ts` → `hero`; image `hero-portrait` |
| Logo wall | `LogoWall.vue` | `content/copy.ts` → `logoWall`; `content/logos.ts` → `wall` |
| Positioning | `PositioningSection.vue` | `content/copy.ts` → `positioning` |
| Work timeline + year rail | `WorkTimeline.vue` | `content/work.ts` → `roles` |
| Built on the side | `SideProjects.vue` | `content/side-projects.ts` |
| The chef part (`#about`, crew register) | `ChefPart.vue` | `content/copy.ts` → `chefPart`; image `chef-line` |
| Mentorship | `MentorshipSection.vue` | `content/copy.ts` → `mentorship`; `content/logos.ts` → `mentorshipLogos` |
| Book banner | `BookBanner.vue` | `content/copy.ts` → `bookBanner`; image `book-cover` |
| Contact + footer | `ContactSection.vue`, `ContactDrawer.vue` | `content/copy.ts` → `contact`; `content/config.ts` → `contactPaths`, `footer` |

Supporting code:

- `composables/useSite.ts`: Lenis, section navigation with header offset and history, overlay locks, the ready signal.
- `composables/useReveal.ts`: reveals and stat count-up.
- `composables/useFocusTrap.ts`: focus handling for the menu and drawer.
- `server/api/contact.post.ts`: form delivery via Resend, with a honeypot and rate limit.
- Also kept: `AppLoader.vue` (the opening hold), `AppCursor.vue` (the cursor dot) and `MediaImage.vue` (all images).

## Swapping things

**Copy.** `content/copy.ts` holds the section copy, `content/work.ts` the role cards, and `content/side-projects.ts` the side projects. Missing facts are marked `TODO: Adam` in these files and never rendered.

**Roles.** Each entry in `content/work.ts` has: company, role, years (optional), `railYear` (use "—" when unknown), summary, three `stats` (or a `list`, as on Atimi), `logos`, `owned` and `more`. The year rail and cards render from it in order.

**Logos.** Each entry in `content/logos.ts` is `{ name, file, approved, aspect }`.

- Approved files render from `public/logos/<slug>.svg` through a CSS mask, so they all take the surrounding ink.
- Entries with `approved: false` or no file render as a neat typeset wordmark.
- To add or replace a logo:
  1. Drop in a single-colour SVG, cropped to its artwork.
  2. Set `file`, `approved: true` and `aspect` (viewBox width ÷ height).
- The wall order is `wall`. The reserve list is `reserve`; it's kept in data and not rendered.
- Never use the Olympic rings.

**Images.** Every slot currently shows a stock stand-in from `public/images/stock/<id>.jpg` (Unsplash licence via Lorem Picsum). To use a real photo:

1. Put it in `public/images/`.
2. Set `src` on its entry in `content/images.ts`.
3. Keep `ratio` matched to the photo and write real `alt` text.

Set `USE_STOCK = false` to see the labeled art-direction placeholders instead. Replace `public/og.png` (1200×630) and `public/favicon.svg` too.

**Fonts and colours.** These live in `assets/css/tokens.css`. The surface register is the page. The crew register (dark ground, grain, tungsten accent) is used only in the chef part.

**Contact paths.** `contactPaths` in `content/config.ts` drives both the drawer form and the server validation.

## Accessibility

- Skip link to content. The header links mark the active section with `aria-current`.
- The year rail links jump to roles and also move focus.
- "More" toggles are buttons with `aria-expanded` and `aria-controls`. The collapsed text is `inert`.
- The menu and contact drawer are modal dialogs that trap focus, close on Escape and return focus to whatever opened them.
- The logo wall's moving rows are decorative. Screen readers get one plain list of names.
- `prefers-reduced-motion`: no smooth scrolling, no drift (the wall becomes a still grid), no count-up, no reveals, instant states.
- All copy is server-rendered. Animations only hide content after JavaScript runs.
