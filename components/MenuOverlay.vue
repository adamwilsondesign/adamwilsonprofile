<script setup lang="ts">
/**
 * The menu is a shelf of cookbooks: the page spines, opened. On desktop each
 * book grows out of its spine's current position to a fifth of the screen,
 * standing at a slightly different height on a dark ground; hovering a book
 * lifts it and shows the chapter's image at the cursor (HoverThumb).
 * Mobile: the same books, lying in a stack.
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

/** the title runs down the spine in one or two lines: fit ~430u of length */
const fitSize = (lines: string[]) => {
  const n = Math.max(...lines.map((l) => l.length))
  return Math.round(Math.min(140, 430 / (n * 0.66)))
}
/** books on a shelf aren't all the same height (vh of headroom above each) */
const DROPS = [0, 4.5, 1.5, 7, 3]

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
    gsap.fromTo(root.value.querySelector('[data-menu-wall]'), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.out' })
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
    tl.to(root.value.querySelector('[data-menu-wall]'), { opacity: 0, duration: 0.6 }, 0.3)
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
    <div class="menu__wall" data-menu-wall aria-hidden="true" />
    <button ref="closeBtn" type="button" class="menu__close label" data-menu-in @click="close()">Close</button>
    <nav aria-label="Chapters">
      <ol class="menu__cols">
        <li
          v-for="(s, i) in allSpines"
          :key="s.id"
          ref="cols"
          class="menu__col"
          :style="{ '--drop': DROPS[i] }"
        >
          <a
            :href="`#${s.id}`"
            class="menu__book book"
            :class="{ 'is-metal': s.binding.metal }"
            :style="{ '--cloth': s.binding.cloth, '--foil': s.binding.foil, '--fs': fitSize(s.title) }"
            :data-thumb="s.thumb"
            @click.prevent="goTo(s.id)"
          >
            <span class="book__band book__band--head" aria-hidden="true" />
            <span class="book__no" data-menu-in aria-hidden="true">{{ s.number }}</span>
            <span class="book__title menu__title-desk" data-menu-in aria-hidden="true">
              <span v-for="(line, li) in s.title" :key="li" class="menu__line">{{ line }}</span>
            </span>
            <span class="book__title menu__title-mob" data-menu-in aria-hidden="true">{{ s.name }}</span>
            <span class="book__author" data-menu-in aria-hidden="true">Adam Wilson</span>
            <span class="book__mark" data-menu-in aria-hidden="true">AW</span>
            <span class="book__band book__band--foot" aria-hidden="true" />
            <span class="sr-only">Chapter {{ s.number }}: {{ s.name }}</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
</template>

<style scoped>
/* ----- mobile: the books lying in a stack ----- */
.menu {
  position: fixed;
  inset: 0;
  z-index: 110;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: var(--crew-ink);
}
.menu__wall {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(120% 80% at 50% 0%, rgb(255 255 255 / 0.05), transparent 60%),
    var(--ink-deep);
}
.menu__close {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 2;
  padding: 9px 14px 8px;
  border-radius: 999px;
  color: var(--crew-ink);
  background: rgb(255 255 255 / 0.1);
  backdrop-filter: blur(14px);
}
.menu__cols {
  position: relative;
  display: grid;
  gap: 6px;
  padding: 72px var(--gutter) 32px;
}
/* lying flat: the spine turns horizontal, rules at the ends */
.menu__book {
  display: block;
  height: 92px;
  border-radius: 3px;
  background-image:
    linear-gradient(180deg, rgb(255 255 255 / 0.1), rgb(0 0 0 / 0.06) 45%, rgb(0 0 0 / 0.32)),
    repeating-linear-gradient(90deg, rgb(255 255 255 / 0.045) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, rgb(0 0 0 / 0.05) 0 1px, transparent 1px 3px);
  transition: transform 0.5s var(--ease-out-expo);
}
.menu__col:nth-child(even) .menu__book {
  margin-left: 14px;
  margin-right: -6px;
}
.menu__book .book__band {
  top: 12%;
  bottom: 12%;
  left: auto;
  right: auto;
  width: 7px;
  height: auto;
  border: 0;
  border-left: 2px solid currentColor;
  border-right: 1px solid currentColor;
}
.menu__book .book__band--head {
  left: 16px;
}
.menu__book .book__band--foot {
  right: 16px;
}
.menu__book .book__no {
  top: 50%;
  left: 52px;
  width: 30px;
  height: 30px;
  font-size: 11px;
  transform: translateY(-50%);
}
.menu__book .book__title {
  top: 50%;
  left: 98px;
  writing-mode: horizontal-tb;
  transform: translateY(-50%);
  font-size: min(40px, 6.2vw);
}
.menu__book .book__author,
.menu__book .book__mark,
.menu__title-desk {
  display: none;
}
.menu__book:active {
  transform: translateX(8px);
}

/* ----- desktop: a shelf of cookbooks standing up ----- */
html.is-h .menu {
  overflow: hidden;
}
html.is-h .menu__close {
  top: calc(45 * var(--u) - 9px);
  left: auto;
  right: calc(36 * var(--u));
  background: none;
  backdrop-filter: none;
}
html.is-h .menu__cols {
  display: block;
  padding: 0;
}
html.is-h .menu__col {
  position: absolute;
  top: 0;
  left: 0;
  height: 100vh;
  width: 20vw;
}
html.is-h .menu__book {
  position: absolute;
  inset: calc(var(--drop) * 1vh) 0 0 0;
  height: auto;
  margin: 0;
  border-radius: 0;
  background-image:
    linear-gradient(
      90deg,
      rgb(0 0 0 / 0.38) 0%,
      rgb(0 0 0 / 0.08) 7%,
      rgb(255 255 255 / 0.12) 22%,
      rgb(255 255 255 / 0.02) 46%,
      rgb(0 0 0 / 0.06) 74%,
      rgb(0 0 0 / 0.4) 100%
    ),
    repeating-linear-gradient(0deg, rgb(255 255 255 / 0.045) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.05) 0 1px, transparent 1px 3px);
  transition:
    transform 0.6s var(--ease-out-expo),
    filter 0.6s var(--ease-out-expo);
}
html.is-h .menu__book:hover,
html.is-h .menu__book:focus-visible {
  transform: translateY(calc(-22 * var(--u)));
  filter: brightness(1.08);
}
html.is-h .menu__book:focus-visible {
  outline: 2px solid var(--foil);
  outline-offset: -10px;
}
html.is-h .menu__book .book__band {
  left: 12%;
  right: 12%;
  width: auto;
  height: calc(10 * var(--u));
  border: 0;
  border-top: 3px solid currentColor;
  border-bottom: 1px solid currentColor;
}
html.is-h .menu__book .book__band--head {
  top: calc(44 * var(--u));
}
html.is-h .menu__book .book__band--foot {
  top: auto;
  bottom: calc(44 * var(--u));
  border-top-width: 1px;
  border-bottom-width: 3px;
}
html.is-h .menu__book .book__no {
  top: calc(96 * var(--u));
  left: 50%;
  width: calc(54 * var(--u));
  height: calc(54 * var(--u));
  font-size: max(11px, calc(14 * var(--u)));
  transform: translateX(-50%);
}
html.is-h .menu__title-mob {
  display: none;
}
html.is-h .menu__book .menu__title-desk {
  display: block;
  top: calc(184 * var(--u));
  left: 50%;
  writing-mode: vertical-rl;
  transform: translateX(-50%);
  font-size: calc(var(--fs) * var(--u));
  line-height: 0.98;
}
.menu__line {
  display: block;
}
/* on a spine this wide, author and imprint sit across the foot */
html.is-h .menu__book .book__author {
  display: block;
  bottom: calc(150 * var(--u));
  writing-mode: horizontal-tb;
  font-size: max(9px, calc(11 * var(--u)));
}
html.is-h .menu__book .book__mark {
  display: block;
  bottom: calc(80 * var(--u));
  font-size: calc(30 * var(--u));
}
</style>
