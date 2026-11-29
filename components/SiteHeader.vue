<script setup lang="ts">
/**
 * Sticky minimal header: wordmark, plain section links with an underline on
 * the active section, and a thin scroll-progress line along the bottom edge.
 * Below 1024px the links collapse to a Menu button.
 */
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { nav, site } from '~/content/config'

const s = useSite()
const active = ref<string | null>(null)
const bar = ref<HTMLElement | null>(null)
let tops: { id: string; top: number }[] = []

function measure() {
  const y = s.scroll()
  tops = nav
    .map((n) => {
      const el = document.getElementById(n.id)
      return el ? { id: n.id, top: el.getBoundingClientRect().top + y } : null
    })
    .filter((t): t is { id: string; top: number } => !!t)
}

function update(y: number) {
  const max = document.documentElement.scrollHeight - window.innerHeight
  if (bar.value) bar.value.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
  // the active section is the last one whose top has passed a line 35% down
  const line = y + window.innerHeight * 0.35
  let cur: string | null = null
  for (const t of tops) if (t.top <= line) cur = t.id
  // at the very bottom, the last section is active
  if (max > 0 && y >= max - 2 && tops.length) cur = tops[tops.length - 1]!.id
  if (cur !== active.value) active.value = cur
}

let offs: (() => void)[] = []
onMounted(() => {
  offs = [s.onMeasure(measure), s.onTick(update)]
  measure()
  update(s.scroll())
})
onBeforeUnmount(() => offs.forEach((f) => f()))
</script>

<template>
  <header class="site-header r-surface" data-site-header data-fixed-ui>
    <div class="site-header__inner wrap">
      <a href="#top" class="site-header__mark">{{ site.name }}</a>
      <nav class="site-header__nav" aria-label="Sections">
        <a
          v-for="n in nav"
          :key="n.id"
          :href="`#${n.id}`"
          class="site-header__link label"
          :class="{ 'is-active': active === n.id }"
          :aria-current="active === n.id ? 'true' : undefined"
        >{{ n.label }}</a>
      </nav>
      <button
        type="button"
        class="site-header__menu label"
        aria-haspopup="dialog"
        :aria-expanded="s.state.menuOpen"
        aria-controls="menu"
        @click="s.state.menuOpen = true"
      >
        Menu
      </button>
    </div>
    <span ref="bar" class="site-header__progress" aria-hidden="true" />
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--header-h);
  background: color-mix(in srgb, var(--surface-bg) 92%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--ink);
  /* hairline track under the progress line */
  box-shadow: inset 0 -1px 0 var(--line);
}
.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}
.site-header__mark {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: 22px;
  letter-spacing: 0.04em;
  line-height: 1;
}
.site-header__nav {
  display: none;
  gap: 36px;
}
.site-header__link {
  position: relative;
  padding: 6px 0;
  letter-spacing: 0.04em;
}
.site-header__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease-out-expo);
}
.site-header__link:hover::after,
.site-header__link.is-active::after {
  transform: scaleX(1);
}
.site-header__menu {
  padding: 8px 0;
  letter-spacing: 0.04em;
}
.site-header__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  will-change: transform;
}
@media (min-width: 1024px) {
  .site-header__nav {
    display: flex;
  }
  .site-header__menu {
    display: none;
  }
}
</style>
