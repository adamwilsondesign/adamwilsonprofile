<script setup lang="ts">
/**
 * Persistent "Menu" and "Connect".
 * Desktop: they ride the open content window between the spine stacks (as on
 * the reference) and take the register of whatever page sits beneath them.
 * Mobile: fixed pills in the top corners.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'

const book = useBook()
const menuBtn = ref<HTMLElement | null>(null)
const connectBtn = ref<HTMLElement | null>(null)

let win = { left: 0, right: 0 }
let regions: { a: number; b: number; reg: string }[] = []
let inset = 45

function setWindow(left: number, right: number) {
  win = { left, right }
}
defineExpose({ setWindow })

function measure() {
  const isH = book.state.mode === 'h'
  const s = book.scroll()
  const u = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--band')) / 80 || 1
  inset = 45 * u
  win.right = win.right || window.innerWidth
  regions = [...document.querySelectorAll<HTMLElement>('#main [data-register]')].map((el) => {
    const r = el.getBoundingClientRect()
    return isH
      ? { a: r.left + s, b: r.right + s, reg: el.dataset.register! }
      : { a: r.top + s, b: r.bottom + s, reg: el.dataset.register! }
  })
}

function regAt(pos: number) {
  // last match wins: nested and overlapping panels come later in the DOM
  let reg = 'surface'
  for (const r of regions) if (pos >= r.a && pos < r.b) reg = r.reg
  return reg
}

function paint(el: HTMLElement | null, reg: string) {
  if (!el) return
  if (el.dataset.reg !== reg) {
    el.dataset.reg = reg
    el.classList.toggle('r-crew', reg === 'crew')
    el.classList.toggle('r-surface', reg !== 'crew')
  }
}

function update(scroll: number) {
  if (!menuBtn.value || !connectBtn.value) return
  if (book.state.mode === 'h') {
    const mx = win.left + inset
    const cw = connectBtn.value.offsetWidth
    const cx = win.right - inset - cw
    menuBtn.value.style.transform = `translate3d(${mx}px,0,0)`
    connectBtn.value.style.transform = `translate3d(${cx}px,0,0)`
    paint(menuBtn.value, regAt(scroll + mx + 10))
    paint(connectBtn.value, regAt(scroll + cx + cw / 2))
  } else {
    menuBtn.value.style.transform = ''
    connectBtn.value.style.transform = ''
    const reg = regAt(scroll + 30)
    paint(menuBtn.value, reg)
    paint(connectBtn.value, reg)
  }
}

let offs: (() => void)[] = []
onMounted(() => {
  offs = [book.onMeasure(measure), book.onTick(update)]
  measure()
  update(book.scroll())
})
onBeforeUnmount(() => offs.forEach((f) => f()))
</script>

<template>
  <div class="site-header" :class="{ 'is-hidden': book.state.menuOpen }" data-fixed-ui>
    <button
      ref="menuBtn"
      type="button"
      class="hbtn label r-crew"
      aria-haspopup="dialog"
      :aria-expanded="book.state.menuOpen"
      aria-controls="menu"
      @click="book.state.menuOpen = true"
    >
      Menu
    </button>
    <a ref="connectBtn" href="#connect" class="hbtn label r-crew" @click.prevent="book.go('connect')">Connect</a>
  </div>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 12px;
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  padding: 0 12px;
  pointer-events: none;
  transition: opacity var(--dur-fast);
}
.site-header.is-hidden {
  /* opacity only: visibility:hidden would blur the Menu button, and focus
     must be able to return to it when the menu closes */
  opacity: 0;
  pointer-events: none;
}
.site-header.is-hidden .hbtn {
  pointer-events: none;
}
.hbtn {
  pointer-events: auto;
  padding: 9px 14px 8px;
  border-radius: 999px;
  color: var(--ink);
  background: color-mix(in srgb, var(--bg) 55%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: color 0.3s, background-color 0.3s;
}

html.is-h .site-header {
  top: 0;
  padding: 0;
  display: block;
}
html.is-h .hbtn {
  position: absolute;
  top: calc(45 * var(--u) - 2px);
  left: 0;
  padding: 2px 0;
  border-radius: 0;
  background: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  will-change: transform;
}
html.is-h .hbtn:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
