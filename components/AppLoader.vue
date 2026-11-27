<script setup lang="ts">
/**
 * The breath before the page begins. Server-rendered so it covers the page
 * from first paint (JS only: without JS there is no loader). Holds for
 * site.loaderHoldMs (and until fonts are ready), then lifts like a page
 * turning and hands over to the hero reveal.
 */
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { site } from '~/content/config'

const book = useBook()
const root = ref<HTMLElement | null>(null)
const line = ref<HTMLElement | null>(null)
const done = ref(false)

onMounted(async () => {
  const reduced = book.state.reduced
  const hold = reduced ? Math.min(site.loaderHoldMs, 1200) : site.loaderHoldMs
  const start = performance.now()

  if (!reduced && line.value) {
    gsap.fromTo(line.value, { scaleX: 0 }, { scaleX: 1, duration: hold / 1000, ease: 'power2.inOut' })
  }
  await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 3000))])
  const remaining = hold - (performance.now() - start)
  if (remaining > 0) await new Promise((r) => setTimeout(r, remaining))

  const finish = () => {
    done.value = true
    document.documentElement.classList.remove('is-loading')
    book.markReady()
  }

  if (reduced || !root.value) return finish()

  const isH = book.state.mode === 'h'
  gsap
    .timeline({ onComplete: finish })
    .to(root.value.querySelectorAll('[data-loader-text]'), { autoAlpha: 0, duration: 0.4, ease: 'power2.out' })
    .to(
      root.value,
      {
        clipPath: isH ? 'inset(0 100% 0 0)' : 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'expo.inOut',
      },
      '-=0.1',
    )
    // hand off to the hero a beat before the curtain clears
    .add(() => {
      document.documentElement.classList.remove('is-loading')
      book.markReady()
    }, '-=0.55')
})
</script>

<template>
  <div v-if="!done" ref="root" class="loader r-surface" aria-hidden="true">
    <div class="loader__inner">
      <p class="label" data-loader-text>{{ site.name }}</p>
      <span class="loader__track" data-loader-text><span ref="line" class="loader__line" /></span>
      <p class="label" data-loader-text>{{ site.role }}</p>
    </div>
  </div>
</template>

<style scoped>
.loader {
  display: none;
}
html.js .loader {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-bg);
  color: var(--surface-ink);
  clip-path: inset(0 0 0 0);
}
.loader__inner {
  display: grid;
  grid-template-columns: auto minmax(120px, 420px) auto;
  align-items: center;
  gap: 20px;
  width: min(760px, 90vw);
  justify-content: center;
}
.loader__track {
  display: block;
  height: 1px;
  background: var(--surface-line);
}
.loader__line {
  display: block;
  height: 1px;
  background: currentColor;
  transform-origin: 0 50%;
  transform: scaleX(0);
}
</style>
