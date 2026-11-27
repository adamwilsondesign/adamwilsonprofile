<script setup lang="ts">
/**
 * Custom cursor (fine pointers only, off under reduced motion): a small dot
 * that follows the pointer, plus a label for elements with [data-cursor].
 * The native cursor stays visible; this is an accent, not a replacement.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'

const book = useBook()
const enabled = ref(false)
const dot = ref<HTMLElement | null>(null)
const text = ref<HTMLElement | null>(null)
const label = ref('')

let cleanup = () => {}

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches || book.state.reduced) return
  enabled.value = true
  requestAnimationFrame(() => {
    if (!dot.value || !text.value) return
    const xDot = gsap.quickTo(dot.value, 'x', { duration: 0.35, ease: 'power3.out' })
    const yDot = gsap.quickTo(dot.value, 'y', { duration: 0.35, ease: 'power3.out' })
    const xTxt = gsap.quickTo(text.value, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTxt = gsap.quickTo(text.value, 'y', { duration: 0.5, ease: 'power3.out' })
    let shown = false
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true
        gsap.to(dot.value, { scale: 1, duration: 0.3 })
      }
      xDot(e.clientX)
      yDot(e.clientY)
      xTxt(e.clientX + 18)
      yTxt(e.clientY)
      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      const next = target?.dataset.cursor ?? ''
      if (next !== label.value) {
        label.value = next
        gsap.to(text.value, { autoAlpha: next ? 1 : 0, duration: 0.25 })
        gsap.to(dot.value, { scale: next ? 1.6 : 1, duration: 0.3 })
      }
    }
    const leave = () => {
      shown = false
      gsap.to(dot.value, { scale: 0, duration: 0.3 })
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    cleanup = () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  })
})
onBeforeUnmount(() => cleanup())
</script>

<template>
  <div v-if="enabled" class="cursor" aria-hidden="true">
    <span ref="dot" class="cursor__dot" />
    <span ref="text" class="cursor__text label">{{ label }}</span>
  </div>
</template>

<style scoped>
.cursor {
  position: fixed;
  inset: 0;
  z-index: 300;
  pointer-events: none;
}
.cursor__dot,
.cursor__text {
  position: absolute;
  top: 0;
  left: 0;
}
.cursor__dot {
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 50%;
  background: var(--crew-accent);
  transform: scale(0);
  mix-blend-mode: normal;
}
.cursor__text {
  margin-top: -0.6em;
  padding: 5px 9px 4px;
  border-radius: 999px;
  background: var(--surface-ink);
  color: var(--surface-bg);
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
}
</style>
