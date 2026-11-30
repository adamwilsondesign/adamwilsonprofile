<script setup lang="ts">
import { hero } from '~/content/copy'

const [first, ...rest] = hero.name.toUpperCase().split(' ')
const words = [first!, rest.join(' ')]
</script>

<template>
  <!-- Full-bleed photo; the name runs up both sides, letters spread to equal length -->
  <section id="top" class="hero r-crew" aria-labelledby="hero-name">
    <div class="hero__bg" data-hero-bg>
      <MediaImage id="hero" fill eager sizes="100vw" />
      <div class="hero__shade" />
    </div>

    <h1 id="hero-name" class="hero__name ff-display" :aria-label="hero.name">
      <span v-for="(w, i) in words" :key="i" class="hero__word" :class="`hero__word--${i}`" aria-hidden="true">
        <span v-for="(c, j) in w.split('')" :key="j" class="hero__char" data-hero-char>{{ c }}</span>
      </span>
    </h1>

    <p class="hero__role label" data-hero-fade>{{ hero.role }}</p>
    <p class="hero__line" data-hero-fade>{{ hero.line }}</p>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: calc(100svh - var(--header-h));
  min-height: 560px;
  overflow: hidden;
  background: var(--crew-bg);
  color: var(--crew-ink);
}
.hero__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.hero__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(0 0 0 / 0.38), rgb(0 0 0 / 0.12) 40%, rgb(0 0 0 / 0.42));
}

/* mobile: ADAM across the top, WILSON across the bottom, justified */
.hero__name {
  position: absolute;
  inset: 28px var(--gutter) 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  line-height: 0.8;
}
.hero__word {
  display: flex;
  justify-content: space-between;
  font-size: calc((100vw - 2 * var(--gutter)) / 6 * 1.48);
}
.hero__char {
  display: inline-block;
}
.hero__role {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% - 30px);
  text-align: center;
  letter-spacing: 0.06em;
}
.hero__line {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  padding: 0 var(--gutter);
  text-align: center;
  font-style: italic;
  font-size: 22px;
  line-height: 1.1;
}

/* desktop: two columns of letters running up the screen */
@media (min-width: 1024px) {
  .hero__name {
    inset: clamp(28px, 5vh, 56px) clamp(20px, 2.5vw, 40px) clamp(28px, 5vh, 56px);
    flex-direction: row;
    align-items: stretch;
  }
  .hero__word {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    font-size: min(24vh, 15vw);
    line-height: 0.78;
  }
  .hero__role {
    top: clamp(24px, 4vh, 40px);
  }
  .hero__line {
    top: auto;
    bottom: clamp(24px, 4vh, 40px);
    font-size: clamp(22px, 1.8vw, 30px);
  }
}
</style>
