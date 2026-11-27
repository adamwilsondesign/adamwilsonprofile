<script setup lang="ts">
/**
 * One client/partner logo, drawn through a CSS mask so it always takes the
 * current text colour (uniform across the site, both registers).
 * Sized by optical area: wide wordmarks get shorter, square marks taller,
 * so a row of mixed logos reads as even weight. `size` is the target height
 * of a square mark, in px (or --u units in the book when `scaled`).
 */
import { computed } from 'vue'
import { logos, type LogoSlug } from '~/content/logos'

const props = withDefaults(defineProps<{ slug: LogoSlug; size?: number }>(), { size: 40 })
const logo = computed(() => logos[props.slug])
const dims = computed(() => {
  const a = logo.value.aspect
  const h = props.size / Math.pow(a, 0.42)
  return { w: h * a, h }
})
</script>

<template>
  <span
    class="logo-mark"
    role="img"
    :aria-label="logo.name"
    :title="logo.name"
    :style="{
      '--w': dims.w.toFixed(1),
      '--h': dims.h.toFixed(1),
      maskImage: `url(/logos/${slug}.svg)`,
      WebkitMaskImage: `url(/logos/${slug}.svg)`,
    }"
  />
</template>

<style scoped>
.logo-mark {
  display: inline-block;
  flex: none;
  width: calc(var(--w) * 1px);
  height: calc(var(--h) * 1px);
  background: currentColor;
  -webkit-mask: no-repeat center / contain;
  mask: no-repeat center / contain;
  vertical-align: middle;
}
html.is-h .logo-mark {
  width: calc(var(--w) * var(--u));
  height: calc(var(--h) * var(--u));
}
</style>
