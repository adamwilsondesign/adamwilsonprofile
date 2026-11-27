<script setup lang="ts">
import { computed } from 'vue'
import type { Chapter, Page } from '~/content/chapters'

const props = defineProps<{ chapter: Chapter; index: number }>()

type IntroPage = Extract<Page, { type: 'intro' }>
const intro = computed(() => props.chapter.pages[0] as IntroPage)
const rest = computed(() => props.chapter.pages.slice(1))
const titleId = computed(() => `${props.chapter.id}-title`)

/**
 * Fit the giant title to the intro column (614u wide, ~330u tall at the
 * 1440×900 reference). Caps in the display face average ~0.64em per glyph (measured).
 */
const titleSize = computed(() => {
  const lines = intro.value.title
  const chars = Math.max(...lines.map((l) => l.length))
  return Math.round(Math.min(288, 600 / (chars * 0.64), 330 / (lines.length * 0.9)))
})
const titleSizeMobile = computed(() => {
  const chars = Math.max(...intro.value.title.map((l) => l.length))
  return Math.round(Math.min(173, 350 / (chars * 0.64)))
})
</script>

<template>
  <section
    :id="chapter.id"
    class="chapter"
    :aria-labelledby="titleId"
    :data-spine-index="index"
    data-chapter
  >
    <div
      class="pg intro"
      :class="[`r-${intro.register}`, { grain: intro.register === 'crew' }]"
      :data-register="intro.register"
    >
      <div class="intro__top">
        <h3 class="label intro__heading" data-reveal="text">{{ intro.heading }}</h3>
        <p v-for="(p, i) in intro.paragraphs" :key="i" class="intro__para" data-reveal="text">{{ p }}</p>
      </div>
      <div class="intro__bottom">
        <p class="label intro__row" aria-hidden="true">
          <span data-reveal="text">Chapter</span>
          <span data-reveal="text">0{{ chapter.number }}</span>
          <span data-reveal="text">{{ chapter.word }}</span>
        </p>
        <h2
          :id="titleId"
          class="ff-display intro__title"
          :style="{ '--ts': titleSize, '--tsm': titleSizeMobile }"
          :aria-label="`Chapter ${chapter.number}: ${chapter.name}`"
        >
          <span v-for="(line, i) in intro.title" :key="i" class="intro__title-line" data-reveal="title" :data-reveal-delay="i * 0.12" aria-hidden="true">{{ line }}</span>
        </h2>
      </div>
    </div>

    <BookPage v-for="(page, i) in rest" :key="i" :page="page" />
  </section>
</template>

<style scoped>
.chapter {
  position: relative;
}

/* ----- vertical ----- */
.intro {
  position: relative;
  display: flex;
  flex-direction: column-reverse;
  gap: 48px;
  padding: 96px var(--gutter) 56px;
  background: var(--bg);
  color: var(--ink);
}
.intro__heading {
  margin-bottom: 20px;
  color: var(--accent);
  letter-spacing: 0.035em;
}
.intro__para {
  font-size: 18px;
  line-height: 1.25;
  max-width: 34em;
}
.intro__row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  margin-bottom: 28px;
  color: var(--accent);
}
.intro__row span:nth-child(2) {
  text-align: center;
}
.intro__row span:nth-child(3) {
  text-align: right;
}
.intro__title {
  font-size: calc(var(--tsm) * 100vw / 390);
  line-height: 0.9;
  color: var(--accent);
}
.intro__title-line {
  display: block;
  white-space: nowrap;
}

/* ----- horizontal ----- */
html.is-h .chapter {
  display: flex;
  height: 100vh;
  /* the chapter's own spine sits over this slot */
  padding-left: var(--band);
  background: var(--surface-bg);
}
html.is-h .chapter:has(> .intro.r-crew) {
  background: var(--crew-bg);
}
html.is-h .intro {
  flex: none;
  width: calc(900 * var(--u));
  height: 100vh;
  flex-direction: column;
  justify-content: space-between;
  gap: 0;
  padding: calc(95 * var(--u)) calc(107 * var(--u)) calc(40 * var(--u)) calc(179 * var(--u));
}
html.is-h .intro__para {
  font-size: max(15px, calc(17.1 * var(--u)));
  max-width: calc(470 * var(--u));
}
html.is-h .intro__heading {
  margin-bottom: calc(40 * var(--u));
}
html.is-h .intro__row {
  margin-bottom: calc(60 * var(--u));
}
html.is-h .intro__title {
  font-size: calc(var(--ts) * var(--u));
  line-height: 0.9;
}
</style>
