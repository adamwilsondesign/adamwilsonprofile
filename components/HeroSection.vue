<script setup lang="ts">
import { hero } from '~/content/copy'

const words = hero.name.toUpperCase().split(' ')
</script>

<template>
  <section id="top" class="hero r-surface" aria-labelledby="hero-name">
    <div class="hero__inner wrap">
      <div class="hero__text">
        <h1 id="hero-name" class="hero__name ff-display" :aria-label="hero.name">
          <span v-for="(w, i) in words" :key="i" class="hero__word" aria-hidden="true">
            <span v-for="(c, j) in w.split('')" :key="j" class="hero__char" data-hero-char>{{ c }}</span>
          </span>
        </h1>
        <p class="hero__role label" data-hero-fade>{{ hero.role }}</p>
        <p class="hero__line" data-hero-fade>{{ hero.line }}</p>
      </div>
      <div class="hero__portrait" data-hero-portrait>
        <MediaImage id="hero-portrait" eager sizes="100vw lg:40vw" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: var(--bg);
  color: var(--ink);
}
.hero__inner {
  display: grid;
  gap: 36px;
  padding-block: 40px 56px;
}
.hero__name {
  font-size: clamp(76px, 25vw, 132px);
  line-height: 0.86;
  margin-bottom: 28px;
}
.hero__word {
  display: block;
  white-space: nowrap;
}
.hero__char {
  display: inline-block;
}
.hero__role {
  margin-bottom: 10px;
  letter-spacing: 0.04em;
}
.hero__line {
  font-style: italic;
  font-size: 24px;
  line-height: 1.15;
}
.hero__portrait {
  overflow: hidden;
}

@media (min-width: 1024px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: end;
    gap: clamp(40px, 6vw, 120px);
    min-height: calc(100svh - var(--header-h));
    padding-block: clamp(32px, 6vh, 72px);
  }
  .hero__text {
    padding-bottom: clamp(8px, 4vh, 48px);
  }
  .hero__name {
    font-size: clamp(120px, 13.5vw, 228px);
  }
  .hero__line {
    font-size: clamp(24px, 2vw, 32px);
  }
  .hero__portrait {
    align-self: stretch;
    display: flex;
    align-items: flex-end;
    max-height: calc(100svh - var(--header-h) - 2 * clamp(32px, 6vh, 72px));
  }
  .hero__portrait :deep(.media-image) {
    height: 100%;
    aspect-ratio: auto !important;
  }
}
</style>
