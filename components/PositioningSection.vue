<script setup lang="ts">
import { positioning } from '~/content/copy'
</script>

<template>
  <section class="pos section r-surface" aria-labelledby="pos-title">
    <div class="pos__inner wrap">
      <h2 id="pos-title" class="pos__statement" data-reveal="title">{{ positioning.statement }}</h2>
      <p class="pos__body" data-reveal="text">{{ positioning.body }}</p>
    </div>
  </section>
</template>

<style scoped>
.pos {
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.pos__inner {
  display: grid;
  gap: 32px;
}
.pos__statement {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(52px, 9vw, 136px);
  line-height: 0.9;
}
.pos__body {
  font-size: clamp(22px, 2.1vw, 30px);
  line-height: 1.22;
  max-width: 30ch;
}
@media (min-width: 1024px) {
  .pos__inner {
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    align-items: end;
    gap: clamp(48px, 7vw, 140px);
  }
}
</style>
