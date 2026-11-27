<script setup lang="ts">
/**
 * The chapter spines (desktop book only).
 * Each spine is pinned to its chapter's leading edge, clamped between the
 * left stack (chapters read) and the right stack (chapters to come). So as
 * you read, spines travel right → left like pages turning. Connect (05) never
 * waits in the right stack: it arrives with its chapter, as on the reference.
 * Also publishes the open "content window" (between the stacks) for the header.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { allSpines, chapters } from '~/content/chapters'

const emit = defineEmits<{ window: [left: number, right: number] }>()
const book = useBook()
const els = ref<HTMLElement[]>([])
const STACK = chapters.length // spines that wait in the right stack

let starts: number[] = []
let band = 80

function measure() {
  band = bandPx()
  starts = allSpines.map((s) => document.getElementById(s.id)?.offsetLeft ?? 0)
}

function update(scroll: number) {
  if (book.state.mode !== 'h' || !els.value.length) return
  const W = window.innerWidth
  let left = 0
  let right = W
  els.value.forEach((el, i) => {
    const start = starts[i]! - scroll
    const minX = i * band
    const x = i < STACK ? Math.min(Math.max(start, minX), W - (STACK - i) * band) : Math.max(start, minX)
    // whole pixels (the 1px overlap in CSS hides any seam between spines)
    el.style.transform = `translate3d(${Math.round(x)}px,0,0)`
    const stuckLeft = x <= minX + 0.5
    el.classList.toggle('is-stuck', stuckLeft)
    if (x < W / 2) left = Math.max(left, x + band)
    else right = Math.min(right, x)
  })
  emit('window', left, right)
}

let offTick: () => void = () => {}
let offMeasure: () => void = () => {}
onMounted(() => {
  offMeasure = book.onMeasure(measure)
  offTick = book.onTick(update)
  measure()
  update(book.scroll())
})
onBeforeUnmount(() => {
  offTick()
  offMeasure()
})
</script>

<template>
  <nav class="spines" aria-label="Chapters" data-fixed-ui>
    <a
      v-for="s in allSpines"
      :key="s.id"
      ref="els"
      :href="`#${s.id}`"
      class="spine book"
      :class="{ 'is-metal': s.binding.metal }"
      :style="{ '--cloth': s.binding.cloth, '--foil': s.binding.foil }"
      :data-thumb="s.thumb"
      :tabindex="s.id === 'connect' ? -1 : undefined"
      :aria-hidden="s.id === 'connect' ? 'true' : undefined"
      @click.prevent="book.go(s.id)"
    >
      <span class="book__band book__band--head" aria-hidden="true" />
      <span class="book__no" aria-hidden="true">{{ s.number }}</span>
      <span class="book__title" aria-hidden="true">{{ s.name }}</span>
      <span class="book__author" aria-hidden="true">Adam Wilson</span>
      <span class="book__mark" aria-hidden="true">AW</span>
      <span class="book__band book__band--foot" aria-hidden="true" />
      <span class="sr-only">Go to chapter {{ s.number }}, {{ s.name }}</span>
    </a>
  </nav>
</template>

<style scoped>
.spines {
  display: none;
}
html.is-h .spines {
  display: block;
  position: fixed;
  inset: 0;
  z-index: 40;
  pointer-events: none;
}
/* A cookbook spine (styles in assets/css/spines.css), sized to the band */
.spine {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(var(--band) + 1px);
  height: 100vh;
  pointer-events: auto;
  will-change: transform;
  transform: translate3d(100vw, 0, 0);
  transition: filter 0.4s var(--ease-out-expo);
}
.spine .book__band--head {
  top: calc(26 * var(--u));
}
.spine .book__band--foot {
  bottom: calc(26 * var(--u));
}
.spine .book__no {
  top: calc(56 * var(--u));
  width: calc(34 * var(--u));
  height: calc(34 * var(--u));
  font-size: max(10px, calc(11 * var(--u)));
}
.spine .book__title {
  top: calc(122 * var(--u));
  font-size: calc(31 * var(--u));
}
.spine .book__author {
  bottom: calc(118 * var(--u));
  font-size: max(8px, calc(9 * var(--u)));
}
.spine .book__mark {
  bottom: calc(52 * var(--u));
  font-size: calc(17 * var(--u));
}
.spine:hover,
.spine:focus-visible {
  filter: brightness(1.12);
}
.spine:focus-visible {
  outline: 2px solid var(--foil);
  outline-offset: -6px;
}
</style>
