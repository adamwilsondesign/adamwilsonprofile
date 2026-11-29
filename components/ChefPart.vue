<script setup lang="ts">
import { chefPart } from '~/content/copy'
</script>

<template>
  <!-- The only crew-register moment on the page -->
  <section id="about" class="chef r-crew grain" aria-labelledby="chef-title">
    <div class="chef__img">
      <MediaImage id="chef-line" fill sizes="100vw lg:50vw" />
    </div>
    <div class="chef__text">
      <h2 id="chef-title" class="chef__title" data-reveal="title">{{ chefPart.heading }}</h2>
      <p class="chef__body" data-reveal="text">{{ chefPart.body }}</p>
      <blockquote class="chef__quote" data-reveal="text">
        <p>{{ chefPart.quote }}</p>
      </blockquote>
    </div>
  </section>
</template>

<style scoped>
.chef {
  position: relative;
  display: grid;
  background: var(--bg);
  color: var(--ink);
}
.chef__img {
  position: relative;
  aspect-ratio: 4 / 5;
  max-height: 80vh;
  overflow: hidden;
}
.chef__text {
  position: relative;
  z-index: 1;
  padding: clamp(56px, 9vw, 140px) var(--gutter);
}
.chef__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(44px, 6.4vw, 104px);
  line-height: 0.92;
  margin-bottom: 32px;
  max-width: 11ch;
}
.chef__body {
  font-size: clamp(19px, 1.6vw, 23px);
  line-height: 1.35;
  max-width: 38ch;
}
.chef__quote {
  margin-top: clamp(40px, 5vw, 72px);
  padding-top: 28px;
  border-top: 1px solid var(--line);
  font-style: italic;
  font-size: clamp(32px, 3.6vw, 56px);
  line-height: 1.05;
  color: var(--accent);
  max-width: 18ch;
}
@media (min-width: 1024px) {
  .chef {
    grid-template-columns: 1fr 1fr;
    min-height: 100svh;
  }
  .chef__img {
    aspect-ratio: auto;
    max-height: none;
  }
  .chef__text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-inline: clamp(48px, 6vw, 120px);
  }
}
</style>
