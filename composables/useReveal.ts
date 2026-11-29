/**
 * Gentle entrance animations (expo-out), fired once per element as it enters
 * the viewport, after the loader:
 *  [data-reveal="title"]  headings: words rise in a mask
 *  [data-reveal="text"]   paragraphs and labels: lines slide up in a mask
 *  [data-reveal="up"]     cards and blocks: fade up
 *  [data-count]           stat numbers: count up from near the final value
 * Under reduced motion nothing is hidden, nothing moves, numbers are final.
 */
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useSite } from './useSite'

const EASE = 'expo.out'
let io: IntersectionObserver | null = null

/** "0 → $8M" animates the last number; "Emmy" or "Hire #2" stays as is */
const NUMBER = /(\d[\d,]*(?:\.\d+)?)(?!.*\d)/

function countUp(el: HTMLElement) {
  const final = el.textContent ?? ''
  const m = final.match(NUMBER)
  if (!m || m.index === undefined) return
  const target = parseFloat(m[1]!.replace(/,/g, ''))
  if (!Number.isFinite(target) || target < 4) return
  const before = final.slice(0, m.index)
  const after = final.slice(m.index + m[1]!.length)
  const commas = m[1]!.includes(',')
  const obj = { v: Math.round(target * 0.88) }
  const fmt = (v: number) => (commas ? Math.round(v).toLocaleString('en-US') : String(Math.round(v)))
  el.textContent = before + fmt(obj.v) + after
  gsap.to(obj, {
    v: target,
    duration: 1.1,
    ease: 'power2.out',
    onUpdate: () => (el.textContent = before + fmt(obj.v) + after),
    onComplete: () => (el.textContent = final),
  })
}

function play(el: HTMLElement) {
  const kind = el.dataset.reveal
  const delay = Number(el.dataset.revealDelay ?? 0)
  if (kind === 'title') {
    const split = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'rv-word', aria: 'auto' })
    gsap.fromTo(split.words, { yPercent: 110 }, {
      yPercent: 0, duration: 1.1, ease: EASE, stagger: 0.06, delay,
      onComplete: () => split.revert(),
    })
  } else if (kind === 'text') {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'rv-line', aria: 'auto' })
    gsap.fromTo(split.lines, { yPercent: 105 }, {
      yPercent: 0, duration: 1.1, ease: EASE, stagger: 0.06, delay,
      onComplete: () => split.revert(),
    })
  } else if (kind === 'up') {
    gsap.fromTo(el, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, delay })
  }
  if (kind !== 'up') el.style.visibility = ''
  el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
  if (el.hasAttribute('data-count')) countUp(el)
}

export function initReveals(root: ParentNode = document) {
  const site = useSite()
  if (site.state.reduced) return
  gsap.registerPlugin(SplitText)
  const els = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  // Hide before reveal (JS only, so SSR/no-JS content is always visible)
  els.forEach((el) => {
    if (el.dataset.reveal === 'up') gsap.set(el, { autoAlpha: 0 })
    else el.style.visibility = 'hidden'
  })
  io?.disconnect()
  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        io?.unobserve(entry.target)
        play(entry.target as HTMLElement)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  )
  els.forEach((el) => io!.observe(el))
}
