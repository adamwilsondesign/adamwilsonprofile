<script setup lang="ts">
/**
 * The menu: the chapters as cookbooks standing on a shelf. On desktop each
 * book flies out of its page spine to its place on the shelf (and back on
 * close); a few unlabeled volumes make it a real shelf. Hovering a book
 * slides it up off the shelf and shows the chapter image at the cursor
 * (HoverThumb). Dialog semantics, focus trap, Escape closes, scroll locked.
 */
import { computed, nextTick, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { allSpines } from '~/content/chapters'

const book = useBook()
const root = ref<HTMLElement | null>(null)
const books = ref<HTMLElement[]>([])
const closeBtn = ref<HTMLElement | null>(null)
const visible = ref(false)
const active = computed(() => visible.value)
let busy = false

useFocusTrap(root, active, () => close(), () => closeBtn.value)

/** Each volume's size on the shelf, in units (1u = 1px at 1440×900) */
const SIZES = [
  { w: 118, h: 560 },
  { w: 104, h: 518 },
  { w: 134, h: 604 },
  { w: 96, h: 488 },
  { w: 112, h: 540 },
]
/** Unlabeled volumes either side, so it reads as a shelf, not a diagram */
const FILLERS_LEFT = [
  { w: 70, h: 470, cloth: '#3b3a35', foil: '#b9a77e' },
  { w: 84, h: 520, cloth: '#6f5a3f', foil: '#e2d3b0' },
]
const FILLERS_RIGHT = [
  { w: 78, h: 500, cloth: '#2c3540', foil: '#c9a457' },
  { w: 60, h: 440, cloth: '#8a7a5c', foil: '#efe5cc' },
]

/** the title runs down the spine, fitted to the book's height and width */
const titleSize = (name: string, w: number, h: number) =>
  Math.round(Math.min(w * 0.4, (h - 250) / (name.length * 0.66)))

function spineRects() {
  return [...document.querySelectorAll<HTMLElement>('.spine')].map((s) => s.getBoundingClientRect())
}

async function open() {
  visible.value = true
  book.lock()
  await nextTick()
  if (book.state.reduced || !root.value) return
  const wall = root.value.querySelector('[data-menu-wall]')
  const shelf = root.value.querySelectorAll('[data-menu-shelf]')
  const inner = root.value.querySelectorAll('[data-menu-in]')
  gsap.fromTo(wall, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
  gsap.fromTo(shelf, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: 0.2 })
  gsap.fromTo(inner, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.7, stagger: 0.02 })
  if (book.state.mode === 'h') {
    // FLIP: each volume starts as its page spine and settles onto the shelf
    const rects = spineRects()
    books.value.forEach((el, i) => {
      const r = rects[i]
      const f = el.getBoundingClientRect()
      if (!r) return
      gsap.fromTo(
        el,
        { x: r.left - f.left, y: r.top - f.top, width: r.width, height: r.height },
        {
          x: 0,
          y: 0,
          width: f.width,
          height: f.height,
          duration: 1.1,
          ease: 'expo.inOut',
          delay: i * 0.04,
          clearProps: 'width,height,transform',
        },
      )
    })
  } else {
    gsap.fromTo(books.value, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.15 })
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
  const wall = root.value.querySelector('[data-menu-wall]')
  const shelf = root.value.querySelectorAll('[data-menu-shelf]')
  const inner = root.value.querySelectorAll('[data-menu-in]')
  const tl = gsap.timeline({ onComplete: finish })
  tl.to(inner, { opacity: 0, duration: 0.2 })
  if (book.state.mode === 'h') {
    // back onto the page, as spines
    const rects = spineRects()
    books.value.forEach((el, i) => {
      const r = rects[i]
      const f = el.getBoundingClientRect()
      if (!r) return
      tl.to(el, { x: r.left - f.left, y: r.top - f.top, width: r.width, height: r.height, duration: 0.9, ease: 'expo.inOut' }, 0.05 + i * 0.03)
    })
  } else {
    tl.to(books.value, { y: 40, opacity: 0, duration: 0.4, stagger: 0.03 }, 0.05)
  }
  tl.to(shelf, { opacity: 0, duration: 0.4 }, 0.1)
  tl.to(wall, { opacity: 0, duration: 0.5 }, 0.45)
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

    <div class="shelf">
      <p class="label shelf__label" data-menu-in aria-hidden="true">Contents</p>
      <nav aria-label="Chapters">
        <ol class="shelf__row">
          <li v-for="(f, i) in FILLERS_LEFT" :key="'l' + i" class="shelf__slot is-filler" aria-hidden="true" :style="{ '--bw': f.w, '--bh': f.h }">
            <span class="vol book" :style="{ '--cloth': f.cloth, '--foil': f.foil }" data-menu-shelf>
              <span class="book__band book__band--head" />
              <span class="book__band book__band--foot" />
            </span>
          </li>
          <li
            v-for="(s, i) in allSpines"
            :key="s.id"
            class="shelf__slot"
            :style="{ '--bw': SIZES[i]!.w, '--bh': SIZES[i]!.h, '--fs': titleSize(s.name, SIZES[i]!.w, SIZES[i]!.h) }"
          >
            <a
              ref="books"
              :href="`#${s.id}`"
              class="vol book"
              :class="{ 'is-metal': s.binding.metal }"
              :style="{ '--cloth': s.binding.cloth, '--foil': s.binding.foil }"
              :data-thumb="s.thumb"
              @click.prevent="goTo(s.id)"
            >
              <span class="book__band book__band--head" aria-hidden="true" />
              <span class="book__no" data-menu-in aria-hidden="true">{{ s.number }}</span>
              <span class="book__title" data-menu-in aria-hidden="true">{{ s.name }}</span>
              <span class="book__mark" data-menu-in aria-hidden="true">AW</span>
              <span class="book__band book__band--foot" aria-hidden="true" />
              <span class="sr-only">Chapter {{ s.number }}: {{ s.name }}</span>
            </a>
          </li>
          <li v-for="(f, i) in FILLERS_RIGHT" :key="'r' + i" class="shelf__slot is-filler" aria-hidden="true" :style="{ '--bw': f.w, '--bh': f.h }">
            <span class="vol book" :style="{ '--cloth': f.cloth, '--foil': f.foil }" data-menu-shelf>
              <span class="book__band book__band--head" />
              <span class="book__band book__band--foot" />
            </span>
          </li>
        </ol>
      </nav>
      <div class="shelf__plank" data-menu-shelf aria-hidden="true" />
    </div>
  </div>
</template>

<style scoped>
.menu {
  /* the size unit for books: --u in the book, scaled to fit on phones */
  --s: min(0.62px, calc((100vw - 32px) / 600));
  position: fixed;
  inset: 0;
  z-index: 110;
  overflow: hidden;
  color: var(--crew-ink);
}
html.is-h .menu {
  --s: var(--u);
}
.menu__wall {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(60% 55% at 50% 38%, rgb(255 236 200 / 0.09), transparent 70%),
    linear-gradient(180deg, #171512, #0d0c0b 70%);
}
.menu__close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  padding: 9px 14px 8px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.1);
  backdrop-filter: blur(14px);
}
html.is-h .menu__close {
  top: calc(45 * var(--u) - 9px);
  right: calc(36 * var(--u));
  background: none;
  backdrop-filter: none;
}

/* the shelf: books stand on the plank, bottoms aligned */
.shelf {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 22vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.shelf__label {
  align-self: center;
  margin-bottom: calc(70 * var(--s));
  color: var(--crew-muted);
}
.shelf__row {
  display: flex;
  align-items: flex-end;
  gap: calc(3 * var(--s));
  padding: 0 calc(20 * var(--s));
}
.shelf__slot {
  position: relative;
  flex: none;
  width: calc(var(--bw) * var(--s));
  height: calc(var(--bh) * var(--s));
}
.shelf__slot.is-filler {
  display: none;
}
html.is-h .shelf__slot.is-filler {
  display: block;
}
.vol {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 2px 2px 0 0;
  box-shadow:
    inset 1px 0 0 rgb(255 255 255 / 0.1),
    inset -1px 0 0 rgb(0 0 0 / 0.45),
    0 0 0 0.5px rgb(0 0 0 / 0.5);
  transition:
    transform 0.6s var(--ease-out-expo),
    filter 0.6s var(--ease-out-expo);
}
a.vol:hover,
a.vol:focus-visible {
  transform: translateY(calc(-34 * var(--s)));
  filter: brightness(1.1);
}
a.vol:focus-visible {
  outline: 2px solid var(--foil);
  outline-offset: 4px;
}

/* spine furniture, scaled to the volume */
.vol .book__band {
  left: 12%;
  right: 12%;
  height: calc(8 * var(--s));
  border-top-width: 2px;
}
.vol .book__band--head {
  top: calc(26 * var(--s));
}
.vol .book__band--foot {
  bottom: calc(26 * var(--s));
}
.vol .book__no {
  top: calc(58 * var(--s));
  width: calc(var(--bw) * 0.36 * var(--s));
  height: calc(var(--bw) * 0.36 * var(--s));
  font-size: max(8px, calc(var(--bw) * 0.1 * var(--s)));
}
.vol .book__title {
  top: calc(120 * var(--s));
  font-size: calc(var(--fs) * var(--s));
}
.vol .book__mark {
  bottom: calc(46 * var(--s));
  font-size: calc(var(--bw) * 0.17 * var(--s));
}

/* the plank: a front edge, a top surface, a shadow beneath */
.shelf__plank {
  position: relative;
  width: min(100vw, calc(1180 * var(--s)));
  height: calc(26 * var(--s));
  margin-top: -1px;
  background: linear-gradient(180deg, #5b4430 0%, #4a3626 30%, #36271b 100%);
  box-shadow:
    inset 0 2px 0 rgb(255 225 180 / 0.18),
    0 calc(30 * var(--s)) calc(40 * var(--s)) rgb(0 0 0 / 0.55);
}
.shelf__plank::before {
  /* the shelf top, seen from slightly above */
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 100%;
  height: calc(10 * var(--s));
  background: linear-gradient(180deg, #2a1f16, #6a5038);
  z-index: -1;
}
</style>
