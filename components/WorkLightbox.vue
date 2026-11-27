<script setup lang="ts">
/**
 * Expanded view for the work gallery, matched to the reference sequence:
 * 1) a dark backing square grows out from the tile, 2) it opens to the full
 * viewport while the image FLIPs from the tile to centre stage, 3) caption,
 * Close and a filmstrip settle in. Close reverses into the current tile.
 * Keyboard: Escape closes, ←/→ step through items, focus is trapped.
 */
import { computed, nextTick, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { work } from '~/content/work'

const book = useBook()
const root = ref<HTMLElement | null>(null)
const backdrop = ref<HTMLElement | null>(null)
const media = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLElement | null>(null)
const visible = ref(false)
const current = ref(0)
const item = computed(() => work[current.value]!)
const active = computed(() => visible.value)
let animating = false
let openTl: gsap.core.Timeline | null = null

useFocusTrap(root, active, () => close(), () => closeBtn.value)

const EASE = 'expo.inOut'

function tileMedia(index: number) {
  return document.querySelector<HTMLElement>(`[data-work-tile="${work[index]!.id}"] .tile__media`)
}

function insetFrom(r: DOMRect, pad = 0) {
  const W = window.innerWidth
  const H = window.innerHeight
  return `inset(${r.top - pad}px ${W - r.right - pad}px ${H - r.bottom - pad}px ${r.left - pad}px)`
}

async function open(index: number) {
  if (visible.value) return
  gsap.registerPlugin(Flip)
  current.value = index
  visible.value = true
  book.lock()
  await nextTick()
  const tile = tileMedia(index)
  const fade = root.value!.querySelectorAll('[data-lb-fade]')
  if (book.state.reduced || !tile || !media.value || !backdrop.value) {
    gsap.set([backdrop.value, ...fade], { clearProps: 'all' })
    return
  }
  animating = true
  const r = tile.getBoundingClientRect()
  tile.style.visibility = 'hidden'
  gsap.set(fade, { opacity: 0 })
  Flip.fit(media.value, tile, { scale: true })
  openTl = gsap
    .timeline({ onComplete: () => (animating = false) })
    .fromTo(backdrop.value, { clipPath: insetFrom(r) }, { clipPath: insetFrom(r, Math.max(30, r.width * 0.22)), duration: 0.35, ease: 'expo.out' })
    .to(backdrop.value, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.8, ease: EASE })
    .to(media.value, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.95, ease: EASE }, 0.2)
    .to(fade, { opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, 0.85)
}

function close() {
  if (!visible.value) return
  // Escape always works: fast-forward an opening that's still running
  if (openTl?.isActive()) {
    openTl.progress(1)
    animating = false
  }
  if (animating) return
  const tile = tileMedia(current.value)
  const done = () => {
    document.querySelectorAll<HTMLElement>('.tile__media').forEach((t) => (t.style.visibility = ''))
    visible.value = false
    book.state.galleryIndex = null
    book.unlock()
    animating = false
  }
  if (book.state.reduced || !tile || !media.value || !backdrop.value) return done()
  animating = true
  const r = tile.getBoundingClientRect()
  const onScreen = r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight
  const fade = root.value!.querySelectorAll('[data-lb-fade]')
  const tl = gsap.timeline({ onComplete: done })
  tl.to(fade, { opacity: 0, duration: 0.25 })
  if (onScreen) {
    tile.style.visibility = 'hidden'
    const fit = Flip.fit(media.value, tile, { scale: true, duration: 0.85, ease: EASE }) as gsap.core.Tween
    tl.add(fit, 0.05)
    tl.to(backdrop.value, { clipPath: insetFrom(r), duration: 0.85, ease: EASE }, 0.05)
  } else {
    tl.to([media.value, backdrop.value], { opacity: 0, duration: 0.4 }, 0.05)
  }
}

function step(dir: 1 | -1) {
  go((current.value + dir + work.length) % work.length)
}

function go(index: number) {
  if (index === current.value || animating) return
  const swap = root.value?.querySelectorAll('[data-lb-swap]')
  if (book.state.reduced || !swap) {
    current.value = index
    return
  }
  gsap.to(swap, {
    opacity: 0,
    duration: 0.2,
    onComplete: () => {
      current.value = index
      gsap.to(swap, { opacity: 1, duration: 0.35, delay: 0.05 })
    },
  })
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault()
    step(1)
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault()
    step(-1)
  }
}

watch(
  () => book.state.galleryIndex,
  (i) => {
    if (i !== null && !visible.value) open(i)
  },
  { immediate: true },
)
</script>

<template>
  <div
    v-if="visible"
    ref="root"
    class="lb r-crew"
    role="dialog"
    aria-modal="true"
    aria-labelledby="lb-title"
    data-fixed-ui
    @keydown="onKey"
  >
    <div ref="backdrop" class="lb__backdrop" @click="close" />

    <button ref="closeBtn" type="button" class="lb__close label" data-lb-fade @click="close">Close</button>

    <figure class="lb__figure">
      <div ref="media" class="lb__media" :data-flip-id="`work-${item.id}`">
        <div data-lb-swap>
          <MediaImage :id="item.image" sizes="lg:60vh 90vw" />
        </div>
      </div>
      <figcaption class="lb__caption" data-lb-fade>
        <div data-lb-swap>
          <h2 id="lb-title" class="lb__title">{{ item.title }}</h2>
          <p class="lb__text">{{ item.caption }}</p>
          <p class="label lb__meta">{{ item.meta }}<template v-if="item.year"> · {{ item.year }}</template></p>
          <LogoRow v-if="item.logos" class="lb__logos" :slugs="item.logos" :size="30" label="Clients" />
        </div>
      </figcaption>
    </figure>

    <div class="lb__nav" data-lb-fade>
      <button type="button" class="label" @click="step(-1)"><span aria-hidden="true">←</span> Previous</button>
      <span class="label" aria-live="polite">{{ String(current + 1).padStart(2, '0') }} / {{ work.length }}</span>
      <button type="button" class="label" @click="step(1)">Next <span aria-hidden="true">→</span></button>
    </div>

    <ul class="lb__strip" data-lb-fade aria-label="All work">
      <li v-for="(w, i) in work" :key="w.id">
        <button
          type="button"
          class="lb__thumb"
          :class="{ 'is-active': i === current }"
          :aria-current="i === current ? 'true' : undefined"
          :aria-label="w.title"
          @click="go(i)"
        >
          <MediaImage :id="w.image" compact sizes="80px" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.lb {
  position: fixed;
  inset: 0;
  z-index: 120;
  color: var(--crew-ink);
}
.lb__backdrop {
  position: absolute;
  inset: 0;
  background: var(--ink-deep);
}
.lb__close {
  position: absolute;
  top: 22px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 12px;
}
.lb__figure {
  position: absolute;
  inset: 72px 16px 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  pointer-events: none;
}
.lb__media {
  width: min(84vw, 52vh);
  transform-origin: 0 0;
  pointer-events: auto;
}
.lb__caption {
  max-width: 34em;
  text-align: center;
  pointer-events: auto;
}
.lb__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 28px;
  line-height: 0.95;
  margin-bottom: 8px;
}
.lb__text {
  font-size: 17px;
  line-height: 1.25;
}
.lb__logos {
  justify-content: center;
  margin-top: 16px;
}
.lb__meta {
  margin-top: 10px;
  color: var(--crew-muted);
}
.lb__nav {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 96px;
  display: flex;
  justify-content: center;
  gap: 28px;
}
.lb__nav button {
  padding: 6px 4px;
}
.lb__strip {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 14px;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 0 16px;
  scrollbar-width: none;
}
.lb__thumb {
  display: block;
  width: 64px;
  filter: grayscale(1);
  opacity: 0.55;
  transition:
    opacity 0.3s,
    filter 0.3s;
}
.lb__thumb.is-active,
.lb__thumb:hover,
.lb__thumb:focus-visible {
  filter: none;
  opacity: 1;
}

/* Desktop: filmstrip runs down the right edge, as on the reference */
@media (min-width: 1024px) {
  .lb__figure {
    inset: 90px 200px 90px 120px;
  }
  .lb__media {
    width: min(40vw, 58vh);
  }
  .lb__title {
    font-size: 40px;
  }
  .lb__nav {
    left: 120px;
    right: 200px;
    bottom: 36px;
  }
  .lb__strip {
    left: auto;
    right: 14px;
    top: 14px;
    bottom: 14px;
    width: 120px;
    flex-direction: column;
    overflow-y: auto;
    padding: 0;
  }
  .lb__thumb {
    width: 120px;
  }
}
</style>
