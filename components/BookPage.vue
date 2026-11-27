<script setup lang="ts">
/**
 * One "page" of a chapter. Desktop: a full-height panel in the horizontal
 * track, widths measured from the reference at 1440×900 (in --u units).
 * Mobile / reduced motion: a stacked block in a vertical flow.
 */
import type { Page } from '~/content/chapters'

defineProps<{ page: Page; chapterTitleId?: string }>()
</script>

<template>
  <!-- Full-bleed image -->
  <div
    v-if="page.type === 'media'"
    class="pg pg--media"
    :class="[`r-${page.register}`, { 'is-narrow': page.size === 'narrow', grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-media__frame">
      <div class="pg-media__inner" data-parallax="5">
        <MediaImage :id="page.image" fill sizes="lg:75vw 100vw" />
      </div>
    </div>
  </div>

  <!-- Image + caption heading + paragraph -->
  <div
    v-else-if="page.type === 'mediaCaption'"
    class="pg pg--caption"
    :class="[`r-${page.register}`, { 'is-shifted': page.variant === 'shifted', grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-caption__img" data-reveal="media">
      <MediaImage :id="page.image" sizes="lg:40vw 100vw" />
    </div>
    <div class="pg-caption__body">
      <h3 v-if="page.heading" class="label pg-heading" data-reveal="text">{{ page.heading }}</h3>
      <p v-for="(p, i) in page.paragraphs" :key="i" class="body-s" data-reveal="text">{{ p }}</p>
    </div>
  </div>

  <!-- Boxed image -->
  <div
    v-else-if="page.type === 'boxed'"
    class="pg pg--boxed"
    :class="[`r-${page.register}`, { grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-boxed__img" data-reveal="media">
      <MediaImage :id="page.image" sizes="lg:70vw 100vw" />
    </div>
  </div>

  <!-- Large text -->
  <div
    v-else-if="page.type === 'text'"
    class="pg pg--text"
    :class="[`r-${page.register}`, { grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-text__inner">
      <h3 v-if="page.heading" class="label pg-heading" data-reveal="text">{{ page.heading }}</h3>
      <p v-for="(p, i) in page.paragraphs" :key="i" class="body-l" data-reveal="text">{{ p }}</p>
    </div>
  </div>

  <!-- Standalone interstitial line -->
  <div
    v-else-if="page.type === 'line'"
    class="pg pg--line"
    :class="[`r-${page.register}`, { grain: page.register === 'crew', 'is-long': page.text.length > 40 }]"
    :data-register="page.register"
  >
    <div class="pg-line__inner">
      <h3 v-if="page.heading" class="label pg-heading" data-reveal="text">{{ page.heading }}</h3>
      <p class="pg-line__text" data-reveal="text">{{ page.text }}</p>
    </div>
  </div>

  <!-- Set list (C's firsts) -->
  <div
    v-else-if="page.type === 'setList'"
    class="pg pg--setlist"
    :class="`r-${page.register}`"
    :data-register="page.register"
  >
    <div class="pg-setlist__inner">
      <p class="body-l pg-setlist__lead" data-reveal="text">{{ page.lead }}</p>
      <ol class="pg-setlist__list">
        <li v-for="(item, i) in page.items" :key="i">
          <span class="label pg-setlist__n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="pg-setlist__item" data-reveal="text">{{ item }}</span>
        </li>
      </ol>
    </div>
  </div>

  <!-- One story (F) -->
  <div
    v-else-if="page.type === 'story'"
    class="pg pg--story"
    :class="[`r-${page.register}`, { grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-story__top">
      <h3 v-if="page.heading" class="label pg-heading" data-reveal="text">{{ page.heading }}</h3>
      <span class="label pg-story__n" aria-hidden="true">{{ String(page.index).padStart(2, '0') }} / {{ String(page.total).padStart(2, '0') }}</span>
    </div>
    <p class="pg-story__text" data-reveal="text">{{ page.text }}</p>
  </div>

  <!-- Logo grid: clients and partners named in the copy -->
  <div
    v-else-if="page.type === 'logos'"
    class="pg pg--logos"
    :class="[`r-${page.register}`, { 'is-wide': page.logos.length > 6 }]"
    :data-register="page.register"
  >
    <div class="pg-logos__inner">
      <p class="label pg-heading" data-reveal="text">{{ page.label }}</p>
      <ul class="pg-logos__grid" :aria-label="page.label">
        <li v-for="slug in page.logos" :key="slug" data-reveal="media">
          <LogoMark :slug="slug" :size="page.logos.length > 6 ? 46 : 54" />
        </li>
      </ul>
    </div>
  </div>

  <!-- Venture (SKINNER, Lyminal, Plated) -->
  <div
    v-else-if="page.type === 'venture'"
    class="pg pg--venture"
    :class="[`r-${page.register}`, { grain: page.register === 'crew' }]"
    :data-register="page.register"
  >
    <div class="pg-venture__img" data-reveal="media">
      <MediaImage :id="page.image" sizes="lg:35vw 100vw" />
    </div>
    <div class="pg-venture__body">
      <h4 class="ff-display pg-venture__name" data-reveal="title">{{ page.name }}</h4>
      <p class="body-s" data-reveal="text">{{ page.text }}</p>
      <LogoRow v-if="page.logos" class="pg-venture__logos" :slugs="page.logos" :size="34" label="Research partners" />
      <a
        v-if="page.href"
        :href="page.href"
        class="label pg-venture__link"
        target="_blank"
        rel="noopener"
        data-cursor="Visit"
      >Visit {{ page.name }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>
    </div>
  </div>

  <!-- Agency Confidential: book-cover panel -->
  <div
    v-else-if="page.type === 'book'"
    class="pg pg--book"
    :class="`r-${page.register}`"
    :data-register="page.register"
  >
    <div class="pg-book__cover" data-reveal="media">
      <MediaImage :id="page.image" sizes="lg:30vw 100vw" />
      <div class="pg-book__jacket" aria-hidden="true">
        <span class="label">Adam Wilson</span>
        <span class="ff-display pg-book__jacket-title">Agency<br>Confidential</span>
      </div>
    </div>
    <div class="pg-book__body">
      <p class="label pg-book__status" data-reveal="text">{{ page.status }}</p>
      <h3 class="ff-display pg-book__title" data-reveal="title">{{ page.title }}</h3>
      <p class="body-l" data-reveal="text">{{ page.text }}</p>
    </div>
  </div>

  <!-- The work gallery -->
  <div
    v-else-if="page.type === 'gallery'"
    class="pg pg--gallery"
    :class="`r-${page.register}`"
    :data-register="page.register"
  >
    <WorkGallery :heading="page.heading" />
  </div>
</template>

<style scoped>
/* ---------- shared ---------- */
.pg {
  position: relative;
  background: var(--bg);
  color: var(--ink);
}
.pg-heading {
  display: block;
  margin-bottom: 20px;
  letter-spacing: 0.035em;
  color: var(--accent);
}
.body-s {
  font-size: 18px;
  line-height: 1.25;
}
.body-s + .body-s {
  margin-top: 0.9em;
}
.body-l {
  font-size: 26px;
  line-height: 1.15;
}
.body-l + .body-l {
  margin-top: 0.8em;
}

/* ---------- vertical flow (mobile, reduced motion) ---------- */
.pg {
  padding: 56px var(--gutter);
}
.pg--media {
  padding: 0;
}
.pg-media__frame {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
}
.pg--media.is-narrow .pg-media__frame {
  width: 78%;
  margin-left: auto;
}
.pg-media__inner {
  position: absolute;
  inset: 0;
}
.pg--caption .pg-caption__img {
  width: 82%;
  margin-bottom: 28px;
}
.pg--caption.is-shifted .pg-caption__img {
  margin-left: auto;
}
.pg--line {
  padding-block: 96px;
}
.pg-line__text {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 40px;
  line-height: 1.02;
}
.pg-setlist__list {
  margin-top: 32px;
  border-top: 1px solid var(--line);
}
.pg-setlist__list li {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 8px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.pg-setlist__n {
  padding-top: 0.5em;
  color: var(--muted);
}
.pg-setlist__item {
  font-size: 26px;
  line-height: 1.1;
}
.pg-story__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 24px;
}
.pg-story__n {
  color: var(--muted);
  margin-left: auto;
}
.pg-story__text {
  font-size: 30px;
  line-height: 1.1;
}
.pg-logos__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border-top: 1px solid var(--line);
}
.pg-logos__grid li {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  padding: 18px 12px;
  border-bottom: 1px solid var(--line);
}
.pg-logos__grid li:nth-child(odd) {
  border-right: 1px solid var(--line);
}
.pg-venture__logos {
  margin-top: 22px;
  color: var(--accent);
}
.pg-venture__img {
  width: 70%;
  margin-bottom: 28px;
}
.pg-venture__name {
  font-size: min(84px, 20vw);
  margin-bottom: 20px;
  color: var(--accent);
}
.pg-venture__link {
  display: inline-block;
  margin-top: 24px;
  padding: 10px 14px;
  border: 1px solid currentColor;
  border-radius: 999px;
}
.pg-book__cover {
  position: relative;
  width: 64%;
  margin: 0 auto 36px;
  box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.45);
}
.pg-book__jacket {
  position: absolute;
  inset: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px;
  background: var(--crew-bg);
  color: var(--crew-ink);
}
.pg-book__jacket-title {
  font-size: min(40px, 7vw);
  line-height: 0.88;
}
.pg-book__status {
  color: var(--accent);
  margin-bottom: 12px;
}
.pg-book__title {
  font-size: min(64px, 11vw);
  width: min-content;
  margin-bottom: 24px;
}
.pg--gallery {
  padding-inline: 0;
}

/* ---------- horizontal book (desktop) ---------- */
html.is-h .pg {
  flex: none;
  height: 100vh;
  padding: 0;
}

html.is-h .body-s {
  font-size: max(15px, calc(17.1 * var(--u)));
  line-height: 1.25;
}
html.is-h .body-l {
  font-size: max(20px, calc(29.25 * var(--u)));
  line-height: 1.12;
}
html.is-h .pg-heading {
  margin-bottom: calc(28 * var(--u));
}

/* media: 1024 / 754 wide, oversized inner for parallax drift */
html.is-h .pg--media {
  width: calc(1024 * var(--u));
}
html.is-h .pg--media.is-narrow {
  width: calc(754 * var(--u));
}
html.is-h .pg-media__frame {
  position: absolute;
  inset: 0;
  aspect-ratio: auto;
  width: auto !important;
}
html.is-h .pg-media__inner {
  inset: -5% -10%;
}

/* media-caption: 1006 wide, 214 padding; image 576 (3:2) top-aligned */
html.is-h .pg--caption {
  width: calc(1006 * var(--u));
  padding: 0 calc(214 * var(--u));
}
html.is-h .pg-caption__img {
  width: 100%;
  margin: 0 0 calc(120 * var(--u));
}
/* shifted: narrower; image overlaps the preceding full-bleed panel */
html.is-h .pg--caption.is-shifted {
  width: calc(640 * var(--u));
  padding: 0 calc(110 * var(--u)) 0 calc(122 * var(--u));
  z-index: 2;
}
html.is-h .pg--caption.is-shifted .pg-caption__img {
  position: absolute;
  top: 0;
  left: calc(-106 * var(--u));
  width: calc(457 * var(--u));
  margin: 0;
}
html.is-h .pg--caption.is-shifted .pg-caption__body {
  position: absolute;
  top: calc(380 * var(--u));
  left: calc(122 * var(--u));
  width: calc(408 * var(--u));
}

/* boxed: 3:2 image, vertically centred */
html.is-h .pg--boxed {
  width: calc(1091 * var(--u));
  padding: 0 calc(99 * var(--u)) 0 0;
  display: flex;
  align-items: center;
}
html.is-h .pg-boxed__img {
  width: 100%;
}

/* large text: 576 measure */
html.is-h .pg--text {
  width: calc(800 * var(--u));
  display: flex;
  align-items: center;
  padding: 0 calc(112 * var(--u));
}

/* interstitial line */
html.is-h .pg--line {
  width: calc(820 * var(--u));
  display: flex;
  align-items: center;
  padding: 0 calc(120 * var(--u));
}
html.is-h .pg--line.is-long {
  width: calc(1060 * var(--u));
}
html.is-h .pg-line__text {
  font-size: calc(72 * var(--u));
  line-height: 1;
}

/* set list */
html.is-h .pg--setlist {
  width: calc(1140 * var(--u));
  display: flex;
  align-items: center;
  padding: 0 calc(120 * var(--u));
}
html.is-h .pg-setlist__list {
  margin-top: calc(48 * var(--u));
}
html.is-h .pg-setlist__list li {
  grid-template-columns: calc(64 * var(--u)) 1fr;
  padding: calc(18 * var(--u)) 0;
}
html.is-h .pg-setlist__item {
  font-size: calc(40 * var(--u));
}

/* story */
html.is-h .pg--story {
  width: calc(760 * var(--u));
  padding: calc(95 * var(--u)) calc(110 * var(--u)) 0;
  display: flex;
  flex-direction: column;
}
html.is-h .pg-story__top {
  margin-bottom: auto;
}
html.is-h .pg-story__text {
  font-size: calc(44 * var(--u));
  line-height: 1.06;
  margin-bottom: calc(250 * var(--u));
}

/* logo grid: a credits board of hairline cells */
html.is-h .pg--logos {
  width: calc(760 * var(--u));
  display: flex;
  align-items: center;
  padding: 0 calc(110 * var(--u));
}
html.is-h .pg--logos.is-wide {
  width: calc(1000 * var(--u));
}
html.is-h .pg-logos__inner {
  width: 100%;
}
html.is-h .pg--logos.is-wide .pg-logos__grid {
  grid-template-columns: repeat(3, 1fr);
}
html.is-h .pg-logos__grid li {
  min-height: calc(132 * var(--u));
  padding: calc(24 * var(--u));
}
html.is-h .pg--logos.is-wide .pg-logos__grid li:nth-child(odd) {
  border-right: 0;
}
html.is-h .pg--logos.is-wide .pg-logos__grid li:not(:nth-child(3n)) {
  border-right: 1px solid var(--line);
}
html.is-h .pg-venture__logos {
  margin-top: calc(32 * var(--u));
}

/* venture: 4:5 image + text */
html.is-h .pg--venture {
  width: calc(1080 * var(--u));
  display: grid;
  grid-template-columns: calc(450 * var(--u)) 1fr;
  gap: calc(80 * var(--u));
  align-items: end;
  padding: 0 calc(110 * var(--u)) calc(110 * var(--u)) calc(60 * var(--u));
}
html.is-h .pg-venture__img {
  width: 100%;
  margin: 0;
}
html.is-h .pg-venture__name {
  font-size: calc(84 * var(--u));
  white-space: nowrap;
  margin-bottom: calc(36 * var(--u));
}
html.is-h .pg-venture__body {
  max-width: calc(400 * var(--u));
}

/* book cover */
html.is-h .pg--book {
  width: calc(1420 * var(--u));
  display: grid;
  grid-template-columns: calc(400 * var(--u)) 1fr;
  gap: calc(110 * var(--u));
  align-items: center;
  padding: 0 calc(140 * var(--u)) 0 calc(120 * var(--u));
}
html.is-h .pg-book__cover {
  width: 100%;
  margin: 0;
}
html.is-h .pg-book__jacket {
  padding: calc(28 * var(--u));
}
html.is-h .pg-book__jacket-title {
  font-size: calc(42 * var(--u));
}
html.is-h .pg-book__title {
  font-size: calc(84 * var(--u));
  margin-bottom: calc(40 * var(--u));
}

html.is-h .pg--gallery {
  width: calc(1173 * var(--u));
}
</style>
