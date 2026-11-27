<script setup lang="ts">
/**
 * "The work": the click-to-expand grid (the slot Root Food uses for dishes).
 * Desktop: three columns of square tiles that drift vertically, each in turn,
 * as the book scrolls, so every tile passes through view.
 * Mobile: a horizontal swipe strip.
 * Clicking a tile opens WorkLightbox, which FLIPs from the tile.
 */
import { onMounted, onBeforeUnmount, ref, computed } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { work } from '~/content/work'

defineProps<{ heading: string }>()
const book = useBook()
const root = ref<HTMLElement | null>(null)
const cols = ref<HTMLElement[]>([])

const columns = computed(() => {
  const out: { item: (typeof work)[number]; index: number }[][] = [[], [], []]
  work.forEach((item, index) => out[index % 3]!.push({ item, index }))
  return out
})

/*
 * Each column drifts only while it sits in the open window between the spine
 * stacks (its left edge at 62% → its right edge at 40% of the viewport), from "first tile in view" to "last tile
 * in view". So any scroll position inside a column's range shows that column,
 * and keyboard focus can always land on a visible tile.
 * START_Y staggers the columns for the reference's offset-rows look.
 */
const START_Y = [120, 330, 40]
const ranges: { from: number; to: number }[] = []
const tweens: gsap.core.Tween[] = []

function setup() {
  tweens.splice(0).forEach((t) => {
    t.scrollTrigger?.kill()
    t.kill()
  })
  ranges.length = 0
  cols.value.forEach((c) => gsap.set(c, { clearProps: 'transform' }))
  if (book.state.mode !== 'h' || !root.value) return
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--band')) / 80 || 1
  const H = window.innerHeight
  cols.value.forEach((col, i) => {
    const from = START_Y[i]! * u
    const to = Math.min(from, H - col.offsetHeight - 110 * u)
    ranges.push({ from, to })
    tweens.push(
      gsap.fromTo(
        col,
        { y: from },
        {
          y: to,
          ease: 'none',
          scrollTrigger: {
            trigger: col,
            horizontal: true,
            start: 'left 62%',
            end: 'right 40%',
            scrub: 0.6,
          },
        },
      ),
    )
  })
}

/** Keyboard: scroll the book to the point where the focused tile is centred. */
function onFocus(e: FocusEvent) {
  const lenis = book.lenis()
  const tile = (e.target as HTMLElement).closest<HTMLElement>('[data-work-tile]')
  if (book.state.mode !== 'h' || !lenis || !tile) return
  const c = Number(tile.dataset.col)
  const st = tweens[c]?.scrollTrigger
  const range = ranges[c]
  if (!st || !range) return
  // offsetTop is untransformed, i.e. the tile's position at y = 0
  const want = window.innerHeight / 2 - tile.offsetHeight / 2 - tile.offsetTop
  const p = Math.min(1, Math.max(0, (want - range.from) / (range.to - range.from)))
  lenis.scrollTo(window.scrollX, { immediate: true, force: true }) // sync after any native focus jump
  lenis.scrollTo(st.start + p * (st.end - st.start), { duration: 0.7, force: true })
}

function open(index: number) {
  book.state.galleryIndex = index
}

let off: () => void = () => {}
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  book.whenReady().then(setup)
  off = book.onMeasure(setup)
})
onBeforeUnmount(() => {
  off()
  tweens.forEach((t) => t.kill())
})
</script>

<template>
  <div ref="root" class="gallery" data-focus-managed @focusin="onFocus">
    <h3 class="label gallery__heading">{{ heading }}</h3>
    <p class="gallery__hint label" aria-hidden="true">Click to expand</p>

    <div class="gallery__grid">
      <ul v-for="(col, c) in columns" :key="c" ref="cols" class="gallery__col" :class="`gallery__col--${c}`">
        <li v-for="{ item, index } in col" :key="item.id">
          <button
            type="button"
            class="tile"
            :data-work-tile="item.id"
            :data-col="c"
            data-cursor="Expand"
            :aria-label="`${item.title}${item.year ? ', ' + item.year : ''}. Open larger view`"
            @click="open(index)"
          >
            <span class="tile__back" aria-hidden="true" />
            <span class="tile__media" :data-flip-id="`work-${item.id}`">
              <MediaImage :id="item.image" compact sizes="lg:20vw 70vw" />
            </span>
            <span class="tile__text" aria-hidden="true">
              <span class="tile__title">{{ item.title }}</span>
              <span class="tile__meta label">{{ item.meta }}<template v-if="item.year"> · {{ item.year }}</template></span>
              <span v-if="item.logos" class="tile__logos">
                <LogoMark v-for="l in item.logos" :key="l" :slug="l" :size="26" />
              </span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
/* ----- vertical / mobile: swipe strip ----- */
.gallery {
  position: relative;
  padding: 0 0 24px;
}
.gallery__heading {
  padding: 0 var(--gutter);
  margin-bottom: 20px;
  color: var(--accent);
}
.gallery__hint {
  display: none;
}
.gallery__grid {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 14px;
  padding: 0 var(--gutter) 8px;
  scrollbar-width: none;
}
.gallery__col {
  display: contents;
}
.gallery__col li {
  flex: none;
  width: 68vw;
  max-width: 320px;
  scroll-snap-align: start;
}

.tile {
  position: relative;
  display: block;
  width: 100%;
  text-align: left;
}
.tile__back {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  aspect-ratio: 1;
  background: var(--ink-deep);
  transform: scale(0.9);
  opacity: 0;
  transition:
    transform 0.6s var(--ease-out-expo),
    opacity 0.3s;
}
.tile__media {
  position: relative;
  display: block;
  transition: transform 0.6s var(--ease-out-expo);
}
.tile:hover .tile__back,
.tile:focus-visible .tile__back {
  opacity: 1;
  transform: scale(1.1);
}
.tile:hover .tile__media,
.tile:focus-visible .tile__media {
  transform: scale(0.94);
}
.tile:focus-visible {
  outline-offset: 18px;
}
.tile__text {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
}
.tile__title {
  font-size: 18px;
  line-height: 1.15;
}
.tile__meta {
  color: var(--muted);
}
.tile__logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: 4px;
}

/* ----- desktop book: drifting three-column grid ----- */
html.is-h .gallery {
  height: 100vh;
  padding: 0;
  overflow: hidden;
}
html.is-h .gallery__heading {
  position: absolute;
  top: calc(95 * var(--u));
  left: calc(40 * var(--u));
  z-index: 2;
  padding: 0;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}
html.is-h .gallery__hint {
  display: block;
  position: absolute;
  bottom: calc(30 * var(--u));
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  padding: 9px 12px 8px;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: var(--bg);
}
html.is-h .gallery__grid {
  position: absolute;
  inset: 0 calc(58 * var(--u)) 0 calc(99 * var(--u));
  display: grid;
  grid-template-columns: repeat(3, calc(259 * var(--u)));
  justify-content: space-between;
  overflow: visible;
  padding: 0;
}
html.is-h .gallery__col {
  display: flex;
  flex-direction: column;
  gap: calc(100 * var(--u));
  will-change: transform;
}
html.is-h .gallery__col li {
  width: 100%;
  max-width: none;
}
html.is-h .tile__title {
  font-size: max(14px, calc(17.1 * var(--u)));
}
</style>
