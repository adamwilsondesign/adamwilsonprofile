/**
 * The book: owns layout mode (horizontal "is-h" vs vertical), Lenis smooth
 * scroll, keyboard input, chapter navigation with history, and overlay locks.
 *
 * Horizontal mode = desktop ≥1024px AND no reduced-motion preference.
 * The document itself is wide (native horizontal scroll), so browser focus,
 * find-in-page and screen readers keep working; Lenis maps wheel/trackpad
 * input on either axis to horizontal travel 1:1, like the reference.
 */
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reactive } from 'vue'

export const H_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

type Mode = 'h' | 'v'
type TickFn = (scroll: number) => void

const state = reactive({
  mode: 'v' as Mode,
  reduced: false,
  ready: false,
  locks: 0,
  menuOpen: false,
  /** id of the contact path whose drawer is open */
  contactPath: null as string | null,
  /** index into work[] of the open lightbox item */
  galleryIndex: null as number | null,
})

/**
 * The layout unit in px, mirroring the CSS (tokens.css): in the book,
 * --u = min(100vh / 900, 100vw / 1440); elsewhere 1. Computed here rather
 * than read from the custom property, which comes back as an unparsed calc().
 */
export function unitPx(): number {
  if (typeof window === 'undefined' || !document.documentElement.classList.contains('is-h')) return 1
  return Math.min(window.innerHeight / 900, window.innerWidth / 1440)
}
/** Width of one chapter spine in px */
export const bandPx = () => 80 * unitPx()

let lenis: Lenis | null = null
let initialised = false
const tickers = new Set<TickFn>()
const measurers = new Set<() => void>()
let readyResolve: () => void = () => {}
const readyPromise = new Promise<void>((r) => (readyResolve = r))

function scrollPos(): number {
  if (lenis) return lenis.scroll
  return state.mode === 'h' ? window.scrollX : window.scrollY
}

function tick() {
  const s = scrollPos()
  tickers.forEach((fn) => fn(s))
}

function measureAll() {
  measurers.forEach((fn) => fn())
  ScrollTrigger.refresh()
  tick()
}

function createLenis() {
  lenis?.destroy()
  lenis = null
  if (state.mode !== 'h') return
  lenis = new Lenis({
    orientation: 'horizontal',
    gestureOrientation: 'both',
    smoothWheel: true,
    wheelMultiplier: 1,
    lerp: 0.1,
    autoRaf: false,
  })
  lenis.on('scroll', () => {
    ScrollTrigger.update()
  })
  if (state.locks > 0) lenis.stop()
}

function applyMode() {
  const isH = window.matchMedia(H_QUERY).matches
  state.reduced = window.matchMedia(REDUCED_QUERY).matches
  const next: Mode = isH ? 'h' : 'v'
  document.documentElement.classList.toggle('is-h', isH)
  if (initialised && next !== state.mode) {
    window.scrollTo(0, 0)
  }
  state.mode = next
  ScrollTrigger.defaults({ horizontal: isH })
  createLenis()
  requestAnimationFrame(measureAll)
}

const editable = (el: EventTarget | null) =>
  el instanceof HTMLElement &&
  (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))

function onKey(e: KeyboardEvent) {
  if (state.mode !== 'h' || !lenis || state.locks > 0 || editable(e.target)) return
  if (e.metaKey || e.ctrlKey || e.altKey) return
  const W = window.innerWidth
  const target = lenis.targetScroll
  let next: number | null = null
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      next = target + 140
      break
    case 'ArrowLeft':
    case 'ArrowUp':
      next = target - 140
      break
    case 'PageDown':
      next = target + W * 0.85
      break
    case 'PageUp':
      next = target - W * 0.85
      break
    case ' ':
      if (e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement) return
      next = target + (e.shiftKey ? -1 : 1) * W * 0.85
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = lenis.limit
      break
  }
  if (next === null) return
  e.preventDefault()
  lenis.scrollTo(Math.max(0, Math.min(next, lenis.limit)), { duration: 0.9 })
}

/** Keep keyboard focus out from under the spine stacks. */
function onFocusIn(e: FocusEvent) {
  if (state.mode !== 'h' || !lenis || state.locks > 0) return
  const el = e.target as HTMLElement
  // chapters receive focus programmatically after navigation: leave the scroll alone
  if (!el?.getBoundingClientRect || el.matches('[data-chapter]') || el.closest('[data-fixed-ui],[data-focus-managed]')) return
  const r = el.getBoundingClientRect()
  const band = bandPx()
  const W = window.innerWidth
  // The browser may already have jumped natively to the element, so measure
  // from the live scroll position (Lenis catches up a frame later).
  if (r.left < band * 5 || r.right > W - band * 4) {
    const dest = window.scrollX + r.left - W * 0.4
    lenis.scrollTo(window.scrollX, { immediate: true, force: true })
    lenis.scrollTo(Math.max(0, Math.min(dest, lenis.limit)), { duration: 0.6, force: true })
  }
}

/** Where a chapter should sit when navigated to. */
function targetFor(id: string): number | null {
  if (id === '' || id === 'top') return 0
  const el = document.getElementById(id)
  if (!el) return null
  if (state.mode === 'h') {
    // Sections marked data-anchor="end" (Connect) sit at the end of the book:
    // anchor to their trailing edge, so arriving there never pulls them back
    if (el.dataset.anchor === 'end') {
      return Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
    }
    const stackIndex = Number(el.dataset.spineIndex ?? 0)
    const band = bandPx()
    return el.offsetLeft - stackIndex * band
  }
  return el.getBoundingClientRect().top + window.scrollY
}

function scrollToId(id: string, opts: { immediate?: boolean } = {}) {
  const t = targetFor(id)
  if (t === null) return
  if (lenis) {
    lenis.scrollTo(t, { immediate: opts.immediate, duration: 1.4, force: true })
  } else {
    window.scrollTo({ top: t, left: 0, behavior: opts.immediate || state.reduced ? 'auto' : 'smooth' })
  }
  // Move focus to the chapter for keyboard and screen reader users
  const el = document.getElementById(id)
  if (el) {
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

function go(id: string) {
  const hash = id ? `#${id}` : ' '
  if (location.hash !== hash) history.pushState(null, '', id ? hash : location.pathname)
  scrollToId(id)
}

function onPopState() {
  scrollToId(decodeURIComponent(location.hash.slice(1)))
}

function lock() {
  state.locks++
  lenis?.stop()
  if (state.mode === 'v') document.documentElement.style.overflow = 'hidden'
}

function unlock() {
  state.locks = Math.max(0, state.locks - 1)
  if (state.locks === 0) {
    lenis?.start()
    document.documentElement.style.overflow = ''
  }
}

function init() {
  if (initialised || typeof window === 'undefined') return
  // Always open on the hero: never restore a mid-book scroll on reload
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (!location.hash) window.scrollTo(0, 0)
  gsap.registerPlugin(ScrollTrigger)
  applyMode()
  initialised = true
  lenis?.stop()

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000)
    tick()
  })
  gsap.ticker.lagSmoothing(0)

  window.matchMedia(H_QUERY).addEventListener('change', applyMode)
  window.matchMedia(REDUCED_QUERY).addEventListener('change', applyMode)
  let rt = 0
  window.addEventListener('resize', () => {
    clearTimeout(rt)
    rt = window.setTimeout(measureAll, 150)
  })
  window.addEventListener('keydown', onKey)
  document.addEventListener('focusin', onFocusIn)
  window.addEventListener('popstate', onPopState)
  document.fonts?.ready.then(measureAll)
}

function markReady() {
  if (state.ready) return
  state.ready = true
  if (state.locks === 0) lenis?.start()
  measureAll()
  const hash = decodeURIComponent(location.hash.slice(1))
  if (hash) scrollToId(hash, { immediate: true })
  else if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
  readyResolve()
}

export function useBook() {
  return {
    state,
    init,
    markReady,
    whenReady: () => readyPromise,
    onTick(fn: TickFn) {
      tickers.add(fn)
      return () => tickers.delete(fn)
    },
    onMeasure(fn: () => void) {
      measurers.add(fn)
      return () => measurers.delete(fn)
    },
    measureAll,
    scroll: scrollPos,
    go,
    scrollToId,
    lock,
    unlock,
    lenis: () => lenis,
  }
}
