<script setup lang="ts">
import { hero } from '~/content/copy'

const first = hero.name.split(' ')[0]!.toUpperCase().split('')
const last = hero.name.split(' ').slice(1).join(' ').toUpperCase().split('')
</script>

<template>
  <header id="top" class="hero r-crew" data-register="crew">
    <div class="hero__bg" data-hero-bg>
      <div class="hero__bg-inner" data-parallax="4">
        <MediaImage id="hero-portrait" fill eager sizes="100vw" />
      </div>
      <div class="hero__shade" />
    </div>

    <h1 class="hero__name ff-display" :aria-label="hero.name">
      <span class="hero__word hero__word--first" aria-hidden="true">
        <span v-for="(c, i) in first" :key="i" class="hero__char" data-hero-char>{{ c }}</span>
      </span>
      <span class="hero__word hero__word--last" aria-hidden="true">
        <span v-for="(c, i) in last" :key="i" class="hero__char" data-hero-char>{{ c }}</span>
      </span>
    </h1>

    <p class="hero__role label" data-hero-fade>{{ hero.role }}</p>
    <p class="hero__line" data-hero-fade>{{ hero.line }}</p>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  height: 100svh;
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
.hero__bg-inner {
  position: absolute;
  inset: -4%;
}
.hero__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(0 0 0 / 0.35), rgb(0 0 0 / 0.15) 40%, rgb(0 0 0 / 0.35));
}

/* Mobile: ADAM across the top, WILSON across the bottom, justified to the same width */
.hero__name {
  position: absolute;
  inset: 64px var(--gutter) 28px;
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

/* Desktop book: the name runs up two columns, letters spread to equal height */
html.is-h .hero {
  flex: none;
  width: calc(100vw - 4 * var(--band));
  height: 100vh;
  min-height: 0;
}
html.is-h .hero__bg-inner {
  inset: -5% -8%;
}
html.is-h .hero__name {
  inset: calc(96 * var(--u)) calc(30 * var(--u)) calc(40 * var(--u));
  flex-direction: row;
  justify-content: space-between;
  align-items: stretch;
}
html.is-h .hero__word {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: calc(204 * var(--u));
  line-height: 0.78;
}
html.is-h .hero__role {
  top: calc(36 * var(--u));
}
html.is-h .hero__line {
  top: auto;
  bottom: calc(36 * var(--u));
  left: 50%;
  right: auto;
  width: calc(300 * var(--u));
  transform: translateX(-50%);
  font-size: max(18px, calc(24 * var(--u)));
}
</style>
