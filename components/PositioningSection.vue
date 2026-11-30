<script setup lang="ts">
import { positioning } from '~/content/copy'

/** visual line breaks for the staggered statement (the copy itself is unchanged) */
const lines = ['A chef owns', 'the whole', 'thing.']
if (lines.join(' ') !== positioning.statement && import.meta.dev) console.warn('[positioning] lines drifted from copy')

/** italicise the closing clause for emphasis */
const split = positioning.body.lastIndexOf(', and I answer')
const bodyLead = split > 0 ? positioning.body.slice(0, split + 2) : positioning.body
const bodyEm = split > 0 ? positioning.body.slice(split + 2) : ''
</script>

<template>
  <section class="pos section r-surface" aria-labelledby="pos-title">
    <div class="pos__inner wrap">
      <h2 id="pos-title" class="pos__statement" :aria-label="positioning.statement">
        <span v-for="(l, i) in lines" :key="i" class="pos__line" :class="`pos__line--${i}`" data-reveal="title" :data-reveal-delay="i * 0.1" aria-hidden="true">{{ l }}</span>
      </h2>
      <p class="pos__body" data-reveal="text">{{ bodyLead }}<em v-if="bodyEm">{{ bodyEm }}</em></p>
    </div>
  </section>
</template>

<style scoped>
.pos {
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.pos__inner {
  position: relative;
}
.pos__statement {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(56px, 13vw, 210px);
  line-height: 0.86;
}
.pos__line {
  display: block;
  white-space: nowrap;
}
.pos__line--1 {
  padding-left: 12%;
}
.pos__line--2 {
  padding-left: 38%;
}
.pos__body {
  margin-top: 36px;
  font-size: clamp(21px, 2vw, 28px);
  line-height: 1.24;
  max-width: 28ch;
}
.pos__body em {
  font-style: italic;
}
/* desktop: the paragraph hangs off the right edge, under the last line */
@media (min-width: 1024px) {
  .pos__body {
    margin: clamp(32px, 4vw, 64px) 0 0 auto;
    max-width: min(28ch, 34%);
  }
}
</style>
