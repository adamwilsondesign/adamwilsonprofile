/**
 * Minimal focus trap for overlays (menu, lightbox, contact drawer).
 * Cycles Tab inside `el`, closes on Escape, restores focus on release.
 */
import { onBeforeUnmount, watch, nextTick, type Ref } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function useFocusTrap(
  el: Ref<HTMLElement | null>,
  active: Ref<boolean>,
  onEscape: () => void,
  initial?: () => HTMLElement | null | undefined,
) {
  let previous: HTMLElement | null = null

  const focusables = () =>
    el.value
      ? [...el.value.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
          (n) => n.offsetParent !== null || n === document.activeElement,
        )
      : []

  function onKey(e: KeyboardEvent) {
    if (!active.value || !el.value) return
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      onEscape()
      return
    }
    if (e.key !== 'Tab') return
    const list = focusables()
    if (!list.length) return
    const first = list[0]!
    const last = list[list.length - 1]!
    if (e.shiftKey && (document.activeElement === first || !el.value.contains(document.activeElement))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (document.activeElement === last || !el.value.contains(document.activeElement))) {
      e.preventDefault()
      first.focus()
    }
  }

  function restore() {
    const el = previous
    previous = null
    document.removeEventListener('keydown', onKey, true)
    // After the overlay's DOM and the opener's visibility have updated
    if (el) requestAnimationFrame(() => el.isConnected && el.focus({ preventScroll: true }))
  }

  watch(active, async (on) => {
    if (on) {
      previous = document.activeElement as HTMLElement | null
      document.addEventListener('keydown', onKey, true)
      await nextTick()
      ;(initial?.() ?? focusables()[0] ?? el.value)?.focus({ preventScroll: true })
    } else {
      restore()
    }
  })

  // Overlays can unmount in the same tick they close
  onBeforeUnmount(restore)
}
