<script setup lang="ts">
import { bookBanner } from '~/content/copy'
</script>

<template>
  <section class="banner r-surface" aria-label="The book">
    <div class="banner__inner wrap" data-reveal="up">
      <div class="banner__cover">
        <MediaImage id="book-cover" compact sizes="120px" />
      </div>
      <p class="banner__text">
        <strong class="banner__title">{{ bookBanner.title }}</strong>
        <span class="banner__sep" aria-hidden="true"> · </span>
        <span>{{ bookBanner.text }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.banner {
  background: var(--bg);
  color: var(--ink);
  border-block: 1px solid var(--line);
}
.banner__inner {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3vw, 40px);
  padding-block: clamp(24px, 3vw, 36px);
}
.banner__cover {
  flex: none;
  width: clamp(56px, 6vw, 84px);
  box-shadow: 0 10px 24px -12px rgb(0 0 0 / 0.45);
}
.banner__text {
  font-size: clamp(19px, 1.8vw, 26px);
  line-height: 1.25;
}
.banner__title {
  font-family: var(--font-display);
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
</style>
