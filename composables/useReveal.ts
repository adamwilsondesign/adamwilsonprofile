/**
 * Entrance animations, matched to the teardown (expo-out everywhere):
 *  [data-reveal="title"]  giant display type: chars grow up from the baseline (scaleY 0→1)
 *  [data-reveal="text"]   paragraphs and labels: lines slide up inside a mask
 *  [data-reveal="media"]  images: settle from a slight overscale
 * Fires once per element when it enters the viewport, after the loader.
 * Under reduced motion nothing is hidden or animated.
 */
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useBook } from './useBook'

const EASE = 'expo.out'
let io: IntersectionObserver | null = null
const parallax: ScrollTrigger[] = []

function play(el: HTMLElement) {
  const kind = el.dataset.reveal
  const delay = Number(el.dataset.revealDelay ?? 0)
  if (kind === 'title') {
    // words first, so per-char wrappers never create break points inside a word
    const split = SplitText.create(el, { type: 'words,chars', wordsClass: 'rv-word', charsClass: 'rv-char', aria: 'auto' })
    gsap.fromTo(
      split.chars,
      { scaleY: 0, transformOrigin: '50% 100%' },
      { scaleY: 1, duration: 1.1, ease: EASE, stagger: 0.045, delay: 0.15 + delay },
    )
  } else if (kind === 'text') {
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'rv-line', aria: 'auto' })
    gsap.fromTo(
      split.lines,
      { yPercent: 105 },
      {
        yPercent: 0,
        duration: 1.25,
        ease: EASE,
        stagger: 0.07,
        delay,
        onComplete: () => split.revert(),
      },
    )
  } else if (kind === 'media') {
    gsap.fromTo(el, { scale: 1.14, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6, ease: EASE, delay })
  }
  el.style.visibility = ''
}

export function initReveals(root: ParentNode = document) {
  const book = useBook()
  const els = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  if (book.state.reduced) return

  gsap.registerPlugin(SplitText, ScrollTrigger)
  // Hide before reveal (JS only, so SSR/no-JS content is always visible)
  els.forEach((el) => {
    if (el.dataset.reveal === 'media') gsap.set(el, { autoAlpha: 0 })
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
    { rootMargin: '0px -4% -6% 0px', threshold: 0.01 },
  )
  els.forEach((el) => io!.observe(el))
}

/** Horizontal-mode parallax: oversized media drift against scroll. */
export function initParallax(root: ParentNode = document) {
  parallax.splice(0).forEach((t) => t.kill())
  const book = useBook()
  if (book.state.mode !== 'h' || book.state.reduced) return
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 6)
    const tween = gsap.fromTo(
      el,
      { xPercent: -amount },
      {
        xPercent: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          horizontal: true,
          start: 'left right',
          end: 'right left',
          scrub: true,
        },
      },
    )
    if (tween.scrollTrigger) parallax.push(tween.scrollTrigger)
  })
}
