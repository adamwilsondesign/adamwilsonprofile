<script setup lang="ts">
/**
 * Chapter hover image, as on the reference: hovering a spine or a menu book
 * ([data-thumb="<image id>"]) shows that chapter's photo following the cursor,
 * clipping open while the image settles from 1.5× to 1×.
 * Fine pointers only; off under reduced motion. Purely decorative.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { gsap } from 'gsap'
import { img } from '~/content/images'

const book = useBook()
const enabled = ref(false)
const box = ref<HTMLElement | null>(null)
const pics = ref<HTMLImageElement[]>([])
const ids = ['thumb-01', 'thumb-02', 'thumb-03', 'thumb-04', 'thumb-05']
const srcs = ids.map((id) => img(id).src ?? '')
let current: string | null = null
let cleanup = () => {}

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches || book.state.reduced) return
  enabled.value = true
  requestAnimationFrame(() => {
    if (!box.value) return
    const xTo = gsap.quickTo(box.value, 'x', { duration: 0.75, ease: 'expo.out' })
    const yTo = gsap.quickTo(box.value, 'y', { duration: 0.75, ease: 'expo.out' })
    gsap.set(box.value, { clipPath: 'inset(50% 50% 50% 50%)' })

    const show = (id: string | null) => {
      if (id === current) return
      current = id
      if (!box.value) return
      // overwrite: the latest state wins. Without it a quick pass over a spine
      // let the slower "open" tween finish after the "close", leaving the
      // image stuck open and following the cursor.
      if (!id) {
        gsap.to(box.value, { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.5, ease: 'expo.out', overwrite: true })
        return
      }
      const i = ids.indexOf(id)
      pics.value.forEach((p, k) => {
        if (k === i) {
          gsap.set(p, { zIndex: 2, opacity: 1 })
          gsap.fromTo(p, { scale: 1.5 }, { scale: 1, duration: 1.5, ease: 'expo.out', overwrite: true })
        } else gsap.set(p, { zIndex: 1 })
      })
      gsap.to(box.value, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.out', overwrite: true })
    }
    let px = -1
    let py = -1
    let lastScroll = book.scroll()
    let suppressed = false
    const move = (e: PointerEvent) => {
      if (Math.abs(e.clientX - px) + Math.abs(e.clientY - py) > 2) suppressed = false
      px = e.clientX
      py = e.clientY
      xTo(px + 24)
      yTo(py - 24)
      const t = (e.target as HTMLElement)?.closest?.('[data-thumb]') as HTMLElement | null
      show(suppressed ? null : (t?.dataset.thumb ?? null))
    }
    // Clicking a spine scrolls the book under a still cursor: hide at once,
    // and while scrolling, re-check what is actually under the pointer.
    const click = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.('[data-thumb]')) {
        suppressed = true
        show(null)
      }
    }
    const offTick = book.onTick((scroll) => {
      if (Math.abs(scroll - lastScroll) < 0.5 || px < 0) return
      lastScroll = scroll
      if (suppressed) return show(null)
      const t = document.elementFromPoint(px, py)?.closest('[data-thumb]') as HTMLElement | null
      show(t?.dataset.thumb ?? null)
    })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('click', click, true)
    const leave = () => show(null)
    document.documentElement.addEventListener('pointerleave', leave)
    cleanup = () => {
      offTick()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('click', click, true)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  })
})
onBeforeUnmount(() => cleanup())
</script>

<template>
  <div v-if="enabled" ref="box" class="hover-thumb" aria-hidden="true">
    <img v-for="(src, i) in srcs" :key="i" ref="pics" :src="src" alt="" loading="lazy" decoding="async">
  </div>
</template>

<style scoped>
.hover-thumb {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 140;
  width: 220px;
  height: 220px;
  margin-top: -220px;
  overflow: hidden;
  pointer-events: none;
  background: var(--ink-deep);
}
html.is-h .hover-thumb {
  width: calc(219 * var(--u));
  height: calc(219 * var(--u));
  margin-top: calc(-219 * var(--u));
}
.hover-thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
