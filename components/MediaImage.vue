<script setup lang="ts">
/**
 * Every image on the site. Reads content/images.ts.
 * No `src` yet → a labeled placeholder showing ratio, id and art direction.
 * `fill` makes it cover its parent (full-bleed panels); otherwise it keeps its ratio.
 */
import { computed } from 'vue'
import { img } from '~/content/images'

const props = withDefaults(
  defineProps<{ id: string; fill?: boolean; sizes?: string; eager?: boolean; compact?: boolean }>(),
  { fill: false, sizes: '100vw', eager: false, compact: false },
)

const entry = computed(() => img(props.id))
/** intrinsic size for the optimiser: 1600px on the long edge, at the slot's ratio */
const dims = computed(() => {
  const [w, h] = entry.value.ratio
  return w >= h ? { w: 1600, h: Math.round((1600 * h) / w) } : { w: Math.round((1600 * w) / h), h: 1600 }
})
const ratioLabel = computed(() => {
  const [w, h] = entry.value.ratio
  const r = w / h
  const known: Record<string, string> = { '1.50': '3:2', '0.80': '4:5', '1.00': '1:1', '0.67': '2:3', '1.60': '16:10' }
  return known[r.toFixed(2)] ?? `${r.toFixed(2)}:1`
})
</script>

<template>
  <div
    class="media-image"
    :class="{ 'is-fill': fill, 'is-compact': compact }"
    :style="fill ? undefined : { aspectRatio: `${entry.ratio[0]} / ${entry.ratio[1]}` }"
  >
    <NuxtImg
      v-if="entry.src"
      :src="entry.src"
      :alt="entry.alt"
      :width="dims.w"
      :height="dims.h"
      :sizes="sizes"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      class="media-image__img"
    />
    <div v-else class="media-image__ph" role="img" :aria-label="entry.alt || undefined" :aria-hidden="entry.alt ? undefined : 'true'">
      <svg class="media-image__x" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <line x1="0" y1="0" x2="100" y2="100" />
        <line x1="100" y1="0" x2="0" y2="100" />
      </svg>
      <span class="media-image__meta label" aria-hidden="true">
        <span>{{ entry.id }}</span>
        <span>{{ ratioLabel }}</span>
      </span>
      <span v-if="!compact" class="media-image__note" aria-hidden="true">{{ entry.note }}</span>
    </div>
  </div>
</template>

<style scoped>
.media-image {
  position: relative;
  width: 100%;
  overflow: hidden;
}
.media-image.is-fill {
  position: absolute;
  inset: 0;
  height: 100%;
}
.media-image__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.media-image__ph {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--ink, #161513) 8%, var(--bg, #f4f1ea));
  color: color-mix(in srgb, var(--ink, #161513) 70%, var(--bg, #f4f1ea));
  container-type: inline-size;
}
.media-image__x {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.media-image__x line {
  stroke: currentColor;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  opacity: 0.18;
}
.media-image__meta {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 10px;
}
.media-image__note {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  max-width: 34ch;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 15px;
  line-height: 1.2;
}
.is-compact .media-image__meta {
  top: 8px;
  left: 8px;
  right: 8px;
  font-size: 9px;
}
@container (max-width: 160px) {
  .media-image__meta span + span {
    display: none;
  }
}
</style>
