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
  band = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--band')) || 80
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
    el.style.transform = `translate3d(${x}px,0,0)`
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
      class="spine label"
      :class="`r-${s.register}`"
      :data-cursor="s.name"
      :tabindex="s.id === 'connect' ? -1 : undefined"
      :aria-hidden="s.id === 'connect' ? 'true' : undefined"
      @click.prevent="book.go(s.id)"
    >
      <span class="spine__n">{{ s.number }}</span>
      <span class="spine__name">{{ s.name }}</span>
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
.spine {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--band);
  height: 100vh;
  pointer-events: auto;
  background: var(--bg);
  color: var(--ink);
  border-left: 1px solid var(--line);
  will-change: transform;
  transform: translate3d(100vw, 0, 0);
}
.spine.r-surface {
  border-left-color: rgb(22 21 19 / 0.35);
}
.spine__n {
  position: absolute;
  top: calc(50 * var(--u));
  left: 0;
  right: 0;
  text-align: center;
  font-size: 12px;
}
.spine__name {
  position: absolute;
  bottom: calc(44 * var(--u));
  left: 50%;
  writing-mode: vertical-rl;
  transform: translateX(-50%) rotate(180deg);
  white-space: nowrap;
  font-size: 12px;
}
.spine:hover .spine__name,
.spine:focus-visible .spine__name {
  color: var(--accent);
}
.spine:focus-visible {
  outline-offset: -6px;
}
</style>
