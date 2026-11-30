<script setup lang="ts">
/**
 * "Those I've cooked with." Rows of logos drifting slowly in opposite
 * directions: three rows on desktop, two on mobile. Hover or keyboard focus
 * pauses a row. Under reduced motion it becomes a static grid.
 * The drifting rows are decorative (aria-hidden); the accessible version is
 * one plain list of names in order.
 */
import { computed } from 'vue'
import { logoWall } from '~/content/copy'
import { logos, wall } from '~/content/logos'

const split = (n: number) => {
  const per = Math.ceil(wall.length / n)
  return Array.from({ length: n }, (_, i) => wall.slice(i * per, (i + 1) * per))
}
const rows3 = computed(() => split(3))
const rows2 = computed(() => split(2))
</script>

<template>
  <section class="wall section r-surface" aria-labelledby="wall-title">
    <div class="wrap">
      <h2 id="wall-title" class="wall__title" data-reveal="title">{{ logoWall.heading }}</h2>
    </div>

    <ul class="sr-only">
      <li v-for="slug in wall" :key="slug">{{ logos[slug].name }}</li>
    </ul>

    <!-- drifting rows: desktop (3) and mobile (2) -->
    <div v-for="(set, k) in [rows3, rows2]" :key="k" class="wall__rows" :class="k === 0 ? 'is-desk' : 'is-mob'" aria-hidden="true">
      <div
        v-for="(row, r) in set"
        :key="r"
        class="wall__row"
        :class="{ 'is-reverse': r % 2 === 1 }"
        :style="{ '--dur': `${60 + r * 8}s` }"
      >
        <div class="wall__track">
          <!-- two copies make a seamless loop -->
          <ul v-for="copy in 2" :key="copy" class="wall__group">
            <li v-for="slug in row" :key="slug" class="wall__item"><LogoMark :slug="slug" :size="54" /></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- reduced motion: a still grid -->
    <div class="wall__still wrap" aria-hidden="true">
      <ul class="wall__grid">
        <li v-for="slug in wall" :key="slug"><LogoMark :slug="slug" :size="46" /></li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.wall {
  background: var(--bg);
  color: var(--ink);
  overflow: hidden;
}
.wall__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(52px, 11vw, 190px);
  line-height: 0.86;
  margin-bottom: clamp(48px, 7vw, 104px);
  max-width: 9ch;
  margin-left: auto;
  text-align: right;
}
.wall__rows {
  display: grid;
  gap: clamp(20px, 3vw, 40px);
}
.wall__rows.is-desk {
  display: none;
}
.wall__row {
  overflow: hidden;
  /* soft fade at both edges */
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.wall__track {
  display: flex;
  width: max-content;
  animation: drift var(--dur) linear infinite;
}
.wall__row.is-reverse .wall__track {
  animation-direction: reverse;
}
.wall__row:hover .wall__track,
.wall__row:focus-within .wall__track {
  animation-play-state: paused;
}
.wall__group {
  display: flex;
  align-items: center;
  flex: none;
}
.wall__item {
  display: flex;
  align-items: center;
  justify-content: center;
  /* fixed cell height: no layout shift whatever the logo */
  height: 88px;
  padding-inline: clamp(28px, 3.5vw, 56px);
}
@keyframes drift {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
.wall__still {
  display: none;
}
@media (min-width: 1024px) {
  .wall__rows.is-desk {
    display: grid;
  }
  .wall__rows.is-mob {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .wall__rows.is-desk,
  .wall__rows.is-mob {
    display: none;
  }
  .wall__still {
    display: block;
  }
  .wall__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background: var(--line);
    border-block: 1px solid var(--line);
  }
  .wall__grid li {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 96px;
    background: var(--bg);
  }
}
@media (prefers-reduced-motion: reduce) and (min-width: 1024px) {
  .wall__grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}
</style>
