<script setup lang="ts">
/**
 * One logo. Approved SVGs are drawn through a CSS mask so they take the
 * current text colour (uniform across the site). Anything without an
 * approved file renders as a typeset wordmark placeholder.
 * Sized by optical area: wide wordmarks get shorter, square marks taller,
 * so a row of mixed logos reads as even weight. `size` is the target height
 * of a square mark, in px.
 */
import { computed } from 'vue'
import { logos, type LogoSlug } from '~/content/logos'

const props = withDefaults(defineProps<{ slug: LogoSlug; size?: number }>(), { size: 40 })
const logo = computed(() => logos[props.slug])
const dims = computed(() => {
  const a = logo.value.aspect ?? 4
  const h = props.size / Math.pow(a, 0.42)
  return { w: h * a, h }
})
</script>

<template>
  <span
    v-if="logo.approved && logo.file"
    class="logo-mark"
    role="img"
    :aria-label="logo.name"
    :title="logo.name"
    :style="{
      '--w': dims.w.toFixed(1),
      '--h': dims.h.toFixed(1),
      maskImage: `url(${logo.file})`,
      WebkitMaskImage: `url(${logo.file})`,
    }"
  />
  <span v-else class="logo-word" :style="{ '--s': size }">{{ logo.name }}</span>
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
/* placeholder wordmark: neutral, so it never reads as the brand's own */
.logo-word {
  display: inline-block;
  flex: none;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: calc(var(--s) * 0.34px);
  line-height: 1;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  vertical-align: middle;
}
</style>
