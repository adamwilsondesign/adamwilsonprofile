<script setup lang="ts">
/**
 * The menu is the spines, opened: on desktop each column grows out of its
 * spine's current position to a fifth of the screen and shows its number,
 * a giant chapter title and a thumbnail. Mobile: stacked rows.
 * Dialog semantics, focus trap, Escape closes, scroll is locked while open.
 */
import { computed, nextTick, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { allSpines } from '~/content/chapters'

const book = useBook()
const root = ref<HTMLElement | null>(null)
const cols = ref<HTMLElement[]>([])
const closeBtn = ref<HTMLElement | null>(null)
const visible = ref(false)
const active = computed(() => visible.value)
let busy = false

useFocusTrap(root, active, () => close(), () => closeBtn.value)

const fitSize = (name: string) => {
  // giant rotated titles fit the column height (~640u of usable length)
  const n = name.length
  return Math.round(Math.min(180, 640 / (n * 0.64)))
}

function spineRects() {
  return [...document.querySelectorAll<HTMLElement>('.spine')].map((s) => s.getBoundingClientRect())
}

async function open() {
  visible.value = true
  book.lock()
  await nextTick()
  if (book.state.reduced || !root.value) return
  const inner = root.value.querySelectorAll('[data-menu-in]')
  if (book.state.mode === 'h') {
    const rects = spineRects()
    const W = window.innerWidth
    gsap.set(inner, { opacity: 0 })
    cols.value.forEach((col, i) => {
      const r = rects[i]
      const fromX = r ? r.left : W
      const fromW = r ? r.width : 0
      gsap.fromTo(
        col,
        { x: fromX, width: fromW },
        { x: (i * W) / allSpines.length, width: W / allSpines.length, duration: 1, ease: 'expo.inOut' },
      )
    })
    gsap.fromTo(inner, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.03, delay: 0.55 })
  } else {
    gsap.fromTo(root.value, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'expo.inOut' })
    gsap.fromTo(inner, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.03, delay: 0.3 })
  }
}

function close(then?: () => void) {
  if (!visible.value || busy) return
  const finish = () => {
    visible.value = false
    book.state.menuOpen = false
    book.unlock()
    busy = false
    then?.()
  }
  if (book.state.reduced || !root.value) return finish()
  busy = true
  const inner = root.value.querySelectorAll('[data-menu-in]')
  const tl = gsap.timeline({ onComplete: finish })
  tl.to(inner, { opacity: 0, duration: 0.25 })
  if (book.state.mode === 'h') {
    // fold back into the spines where they currently sit
    const rects = spineRects()
    const W = window.innerWidth
    cols.value.forEach((col, i) => {
      const r = rects[i]
      tl.to(col, { x: r ? r.left : W, width: r ? r.width : 0, duration: 0.85, ease: 'expo.inOut' }, 0.1)
    })
  } else {
    tl.to(root.value, { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'expo.inOut' }, 0.1)
  }
}

function goTo(id: string) {
  close(() => book.go(id))
}

watch(
  () => book.state.menuOpen,
  (on) => (on ? open() : close()),
  { immediate: true },
)
</script>

<template>
  <div
    v-if="visible"
    id="menu"
    ref="root"
    class="menu"
    role="dialog"
    aria-modal="true"
    aria-label="Menu"
    data-fixed-ui
  >
    <button ref="closeBtn" type="button" class="menu__close label" data-menu-in @click="close()">Close</button>
    <nav aria-label="Chapters">
      <ol class="menu__cols">
        <li v-for="s in allSpines" :key="s.id" ref="cols" class="menu__col" :class="`r-${s.register}`">
          <a :href="`#${s.id}`" class="menu__link" :data-cursor="s.name" @click.prevent="goTo(s.id)">
            <span class="label menu__n" data-menu-in>{{ s.number }}</span>
            <span class="label menu__name" data-menu-in>{{ s.name }}</span>
            <span class="menu__thumb" data-menu-in aria-hidden="true">
              <MediaImage :id="s.thumb" compact sizes="180px" />
            </span>
            <span
              class="ff-display menu__title"
              data-menu-in
              :style="{ '--fs': fitSize(s.name) }"
              aria-hidden="true"
            >{{ s.name }}</span>
            <span class="sr-only">{{ s.number }}. {{ s.name }}</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
</template>

<style scoped>
/* ----- mobile: stacked rows ----- */
.menu {
  position: fixed;
  inset: 0;
  z-index: 110;
  overflow-y: auto;
  background: var(--surface-bg);
  overscroll-behavior: contain;
}
.menu__close {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 2;
  padding: 9px 14px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface-ink) 12%, transparent);
  backdrop-filter: blur(14px);
}
.menu__cols {
  padding-top: 60px;
}
.menu__col {
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.menu__link {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-areas:
    'n name name'
    'title title thumb';
  align-items: end;
  gap: 10px 16px;
  padding: 18px var(--gutter) 20px;
}
.menu__n {
  grid-area: n;
}
.menu__name {
  grid-area: name;
  text-align: right;
}
.menu__thumb {
  grid-area: thumb;
  width: 64px;
}
.menu__title {
  grid-area: title;
  font-size: clamp(44px, 14vw, 96px);
  line-height: 0.85;
}
.menu__link:hover .menu__title,
.menu__link:focus-visible .menu__title {
  color: var(--accent);
}

/* ----- desktop: the spines, opened ----- */
html.is-h .menu {
  overflow: hidden;
  background: none;
}
html.is-h .menu__close {
  top: calc(45 * var(--u) - 9px);
  left: auto;
  right: calc(45 * var(--u) - 14px);
  background: none;
  backdrop-filter: none;
  color: var(--surface-ink);
}
html.is-h .menu__cols {
  padding: 0;
}
html.is-h .menu__col {
  position: absolute;
  top: 0;
  left: 0;
  height: 100vh;
  width: 20vw;
  border-top: 0;
  border-left: 1px solid var(--line);
  overflow: hidden;
}
html.is-h .menu__col.r-surface {
  border-left-color: rgb(22 21 19 / 0.35);
}
html.is-h .menu__link {
  display: block;
  position: absolute;
  inset: 0;
  width: 20vw;
  padding: 0;
}
html.is-h .menu__n {
  position: absolute;
  top: calc(50 * var(--u));
  left: calc(34 * var(--u));
}
html.is-h .menu__name {
  position: absolute;
  bottom: calc(44 * var(--u));
  left: calc(34 * var(--u));
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  text-align: left;
}
html.is-h .menu__thumb {
  position: absolute;
  top: calc(130 * var(--u));
  right: calc(34 * var(--u));
  width: calc(150 * var(--u));
}
html.is-h .menu__title {
  position: absolute;
  bottom: calc(40 * var(--u));
  left: calc(70 * var(--u));
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
  font-size: calc(var(--fs) * var(--u));
  line-height: 0.85;
}
</style>
