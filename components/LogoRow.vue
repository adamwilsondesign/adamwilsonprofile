<script setup lang="ts">
import type { LogoSlug } from '~/content/logos'

withDefaults(defineProps<{ slugs: LogoSlug[]; size?: number; label?: string }>(), { size: 40, label: undefined })
</script>

<template>
  <ul class="logo-row" :aria-label="label">
    <li v-for="s in slugs" :key="s"><LogoMark :slug="s" :size="size" /></li>
  </ul>
</template>

<style scoped>
.logo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 28px;
}
.logo-row li {
  display: flex;
}
html.is-h .logo-row {
  gap: calc(26 * var(--u)) calc(40 * var(--u));
}
</style>
