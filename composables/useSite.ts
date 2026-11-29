/**
 * Site runtime: one vertical scroll on every device.
 * Lenis smooths wheel scrolling (native touch, keyboard and find-in-page all
 * still work); it's off under reduced motion. Also owns section navigation
 * with history and a sticky-header offset, overlay scroll locks, and the
 * "ready" signal the loader gives.
 */
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { reactive } from 'vue'

export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

type TickFn = (scroll: number) => void

const state = reactive({
  reduced: false,
  ready: false,
  locks: 0,
  menuOpen: false,
  /** id of the contact path whose drawer is open */
  contactPath: null as string | null,
})

let lenis: Lenis | null = null
let initialised = false
const tickers = new Set<TickFn>()
const measurers = new Set<() => void>()
let readyResolve: () => void = () => {}
const readyPromise = new Promise<void>((r) => (readyResolve = r))

const scrollPos = () => (lenis ? lenis.scroll : window.scrollY)

function tick() {
  const s = scrollPos()
  tickers.forEach((fn) => fn(s))
}

function measureAll() {
  measurers.forEach((fn) => fn())
  tick()
}

function setupLenis() {
  lenis?.destroy()
  lenis = null
  state.reduced = window.matchMedia(REDUCED_QUERY).matches
  if (state.reduced) return
  lenis = new Lenis({ smoothWheel: true, lerp: 0.12, autoRaf: false })
  if (state.locks > 0 || !state.ready) lenis.stop()
}

/** Height of the sticky header, so anchors land below it */
function headerOffset() {
  return document.querySelector<HTMLElement>('[data-site-header]')?.offsetHeight ?? 0
}

function targetFor(id: string): number | null {
  if (id === '' || id === 'top') return 0
  const el = document.getElementById(id)
  if (!el) return null
  // honour the target's own scroll-margin-top (e.g. clears the year rail too)
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || headerOffset()
  return Math.max(0, el.getBoundingClientRect().top + scrollPos() - margin)
}

function scrollToId(id: string, opts: { immediate?: boolean } = {}) {
  const t = targetFor(id)
  if (t === null) return
  if (lenis) lenis.scrollTo(t, { immediate: opts.immediate, duration: 1.2, force: true })
  else window.scrollTo({ top: t, behavior: 'auto' })
  // Move focus to the section for keyboard and screen reader users
  const el = document.getElementById(id)
  if (el) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

function go(id: string) {
  const hash = id ? `#${id}` : ''
  if (location.hash !== hash) history.pushState(null, '', id ? hash : location.pathname)
  scrollToId(id)
}

function onPopState() {
  scrollToId(decodeURIComponent(location.hash.slice(1)))
}

function lock() {
  state.locks++
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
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
  initialised = true
  // Always open at the top: never restore a mid-page scroll on reload
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (!location.hash) window.scrollTo(0, 0)
  setupLenis()

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000)
    tick()
  })
  gsap.ticker.lagSmoothing(0)

  window.matchMedia(REDUCED_QUERY).addEventListener('change', setupLenis)
  let rt = 0
  window.addEventListener('resize', () => {
    clearTimeout(rt)
    rt = window.setTimeout(measureAll, 150)
  })
  window.addEventListener('popstate', onPopState)
  // In-page links (#work etc.) go through the offset-aware scroller
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
    const id = a.getAttribute('href')!.slice(1)
    if (id && !document.getElementById(id)) return
    e.preventDefault()
    go(id)
  })
  document.fonts?.ready.then(measureAll)
}

function markReady() {
  if (state.ready) return
  state.ready = true
  if (state.locks === 0) lenis?.start()
  measureAll()
  const hash = decodeURIComponent(location.hash.slice(1))
  if (hash) scrollToId(hash, { immediate: true })
  readyResolve()
}

export function useSite() {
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
