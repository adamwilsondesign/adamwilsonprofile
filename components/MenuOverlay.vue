<script setup lang="ts">
/**
 * Menu overlay: a plain typographic section index. The four sections set
 * large, then LinkedIn, Instagram and a "Get in touch" button.
 * Dialog semantics, focus trap, Escape closes, scroll locked while open.
 */
import { computed, nextTick, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { nav, socials } from '~/content/config'

const s = useSite()
const root = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLElement | null>(null)
const visible = ref(false)
const active = computed(() => visible.value)
let busy = false

useFocusTrap(root, active, () => close(), () => closeBtn.value)

async function open() {
  visible.value = true
  s.lock()
  await nextTick()
  if (s.state.reduced || !root.value) return
  // opacity only: visibility:hidden would block the focus trap's initial focus
  gsap.fromTo(root.value, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })
  gsap.fromTo(
    root.value.querySelectorAll('[data-menu-in]'),
    { yPercent: 60, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.05 },
  )
}

function close(then?: () => void) {
  if (!visible.value || busy) return
  const finish = () => {
    visible.value = false
    s.state.menuOpen = false
    s.unlock()
    busy = false
    then?.()
  }
  if (s.state.reduced || !root.value) return finish()
  busy = true
  gsap.to(root.value, { opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: finish })
}

function goTo(id: string) {
  close(() => s.go(id))
}

function getInTouch() {
  close(() => (s.state.contactPath = 'contact'))
}

watch(
  () => s.state.menuOpen,
  (on) => (on ? open() : close()),
  { immediate: true },
)
</script>

<template>
  <div
    v-if="visible"
    id="menu"
    ref="root"
    class="menu r-surface"
    role="dialog"
    aria-modal="true"
    aria-label="Menu"
    data-fixed-ui
  >
    <div class="menu__bar wrap">
      <span class="menu__mark">Adam Wilson</span>
      <button ref="closeBtn" type="button" class="label menu__close" @click="close()">Close</button>
    </div>
    <div class="menu__body wrap">
      <nav aria-label="Sections">
        <ul class="menu__links">
          <li v-for="n in nav" :key="n.id" class="menu__item">
            <a :href="`#${n.id}`" class="menu__link" data-menu-in @click.prevent="goTo(n.id)">{{ n.label }}</a>
          </li>
        </ul>
      </nav>
      <div class="menu__foot" data-menu-in>
        <ul class="menu__socials">
          <li v-for="so in socials" :key="so.label">
            <a :href="so.href" target="_blank" rel="noopener" class="label">{{ so.label }}<span class="sr-only"> (opens in a new tab)</span></a>
          </li>
        </ul>
        <button type="button" class="menu__cta label" @click="getInTouch">Get in touch</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: 110;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--bg);
  color: var(--ink);
}
.menu__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-h);
  flex: none;
  box-shadow: inset 0 -1px 0 var(--line);
}
.menu__mark {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 22px;
  letter-spacing: 0.04em;
}
.menu__close {
  padding: 8px 0;
  letter-spacing: 0.04em;
}
.menu__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 48px;
  padding-block: clamp(32px, 7vh, 80px) 40px;
}
.menu__item {
  overflow: hidden;
}
.menu__link {
  display: inline-block;
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(52px, 11vw, 132px);
  line-height: 0.95;
  padding-block: 0.04em;
}
.menu__link:hover,
.menu__link:focus-visible {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.08em;
}
.menu__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.menu__socials {
  display: flex;
  gap: 28px;
}
.menu__socials a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.menu__cta {
  padding: 14px 22px 13px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--bg);
}
</style>
