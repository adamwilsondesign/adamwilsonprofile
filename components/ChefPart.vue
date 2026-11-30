<script setup lang="ts">
import { chefPart } from '~/content/copy'
</script>

<template>
  <!-- The only crew-register moment on the page. Not a 50/50 split: the photo
       runs wide and the text panel overlaps its edge; the quote breaks out large. -->
  <section id="about" class="chef r-crew grain" aria-labelledby="chef-title">
    <div class="chef__inner">
      <div class="chef__img" data-reveal="up">
        <MediaImage id="chef-line" fill sizes="100vw lg:62vw" />
      </div>
      <div class="chef__panel">
        <h2 id="chef-title" class="chef__title" data-reveal="title">{{ chefPart.heading }}</h2>
        <p class="chef__body" data-reveal="text">{{ chefPart.body }}</p>
      </div>
      <blockquote class="chef__quote" data-reveal="text">
        <p>{{ chefPart.quote }}</p>
      </blockquote>
    </div>
  </section>
</template>

<style scoped>
.chef {
  position: relative;
  background: var(--bg);
  color: var(--ink);
  overflow: hidden;
}
.chef__inner {
  position: relative;
  z-index: 1;
}
.chef__img {
  position: relative;
  aspect-ratio: 4 / 5;
  max-height: 78vh;
  overflow: hidden;
}
.chef__panel {
  position: relative;
  margin: -56px var(--gutter) 0;
  padding: 36px 28px;
  background: var(--bg);
}
.chef__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(44px, 6vw, 96px);
  line-height: 0.9;
  margin-bottom: 28px;
  max-width: 11ch;
}
.chef__body {
  font-size: clamp(19px, 1.5vw, 22px);
  line-height: 1.35;
  max-width: 36ch;
}
.chef__quote {
  padding: 24px var(--gutter) clamp(64px, 9vw, 140px);
  font-style: italic;
  font-size: clamp(40px, 6.4vw, 112px);
  line-height: 0.98;
  color: var(--accent);
}
@media (min-width: 1024px) {
  .chef__inner {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    padding-top: clamp(80px, 9vw, 140px);
  }
  .chef__img {
    grid-column: 1 / 9;
    grid-row: 1 / span 2;
    aspect-ratio: 4 / 3.4;
    max-height: none;
  }
  /* the text panel overlaps the photo's right edge */
  .chef__panel {
    grid-column: 7 / 13;
    grid-row: 1;
    align-self: start;
    margin: clamp(48px, 7vw, 120px) var(--gutter) 0 0;
    padding: clamp(36px, 3.6vw, 64px);
  }
  /* the quote breaks out across the grid, below and over the photo's foot */
  .chef__quote {
    grid-column: 4 / 13;
    grid-row: 2 / span 2;
    align-self: end;
    margin-top: -0.6em;
    padding: 0 var(--gutter) clamp(80px, 9vw, 140px) 0;
    position: relative;
    z-index: 2;
    text-shadow: 0 2px 30px rgb(0 0 0 / 0.55);
  }
}
</style>
