<script setup lang="ts">
/**
 * A cloth-bound book in 3D, in the same binding language as the chapter
 * spines (assets/css/spines.css): cover with a gilt frame, a tipped-in photo
 * plate and foil title; a spine with title and imprint; page edges.
 * Turned slightly towards the viewer; straightens a little on hover.
 */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{ title: string; author: string; image: string; cloth?: string; foil?: string }>(),
  { cloth: '#171513', foil: '#c9a457' },
)
const lines = computed(() => props.title.split(' '))
</script>

<template>
  <div class="cb" role="img" :aria-label="`${title} by ${author}, cloth-bound book`">
    <div class="cb__book" :style="{ '--cloth': cloth, '--foil': foil }">
      <!-- front cover -->
      <div class="cb__face cb__cover book is-metal" aria-hidden="true">
        <span class="cb__frame" />
        <span class="cb__author">{{ author }}</span>
        <span class="cb__plate"><MediaImage :id="image" compact sizes="lg:20vw 40vw" /></span>
        <span class="cb__title book__title">
          <span v-for="(l, i) in lines" :key="i" class="cb__line">{{ l }}</span>
        </span>
        <span class="cb__mark book__mark">AW</span>
      </div>
      <!-- spine -->
      <div class="cb__face cb__spine book is-metal" aria-hidden="true">
        <span class="book__band book__band--head" />
        <span class="book__title cb__spine-title">{{ title }}</span>
        <span class="book__mark cb__spine-mark">AW</span>
        <span class="book__band book__band--foot" />
      </div>
      <!-- page edges and back -->
      <div class="cb__face cb__pages" aria-hidden="true" />
      <div class="cb__face cb__top" aria-hidden="true" />
      <div class="cb__face cb__back book" aria-hidden="true" />
    </div>
    <div class="cb__shadow" aria-hidden="true" />
  </div>
</template>

<style scoped>
.cb {
  --w: 230px;
  --h: 322px;
  --d: 44px;
  position: relative;
  width: var(--w);
  height: var(--h);
  margin: 0 auto;
  perspective: 1600px;
}
html.is-h .cb {
  --w: calc(360 * var(--u));
  --h: calc(500 * var(--u));
  --d: calc(64 * var(--u));
}
.cb__book {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: rotateY(32deg) rotateX(4deg);
  transition: transform 1.2s var(--ease-out-expo);
}
.cb:hover .cb__book {
  transform: rotateY(18deg) rotateX(2deg);
}
.cb__face {
  position: absolute;
  backface-visibility: hidden;
}

/* cover */
.cb__cover {
  inset: 0;
  transform: translateZ(calc(var(--d) / 2));
  border-radius: 1px 4px 4px 1px;
  background-image:
    linear-gradient(90deg, rgb(0 0 0 / 0.45) 0%, rgb(0 0 0 / 0.1) 3%, rgb(255 255 255 / 0.06) 6%, transparent 30%, rgb(0 0 0 / 0.12) 100%),
    repeating-linear-gradient(0deg, rgb(255 255 255 / 0.04) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.06) 0 1px, transparent 1px 3px);
}
.cb__frame {
  position: absolute;
  inset: 7% 8% 7% 11%;
  border: 1px solid var(--foil);
  outline: 1px solid var(--foil);
  outline-offset: 4px;
  opacity: 0.85;
}
.cb__author {
  position: absolute;
  top: 12%;
  left: 11%;
  right: 8%;
  text-align: center;
  font-family: var(--font-sans);
  font-size: calc(var(--w) * 0.036);
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--foil);
}
.cb__plate {
  position: absolute;
  top: 20%;
  left: 27%;
  right: 24%;
  aspect-ratio: 2 / 3;
  max-height: 34%;
  overflow: hidden;
  box-shadow:
    0 0 0 1px var(--foil),
    0 2px 6px rgb(0 0 0 / 0.5);
}
.cb__plate :deep(.media-image) {
  height: 100%;
}
.cb__plate :deep(img) {
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.4) sepia(0.25);
}
.cb__title {
  position: absolute;
  top: 60%;
  left: 11%;
  right: 8%;
  writing-mode: horizontal-tb;
  transform: none;
  text-align: center;
  font-size: calc(var(--w) * 0.115);
  line-height: 0.95;
  letter-spacing: 0.02em;
}
.cb__line {
  display: block;
}
.cb__mark {
  bottom: 10%;
  left: calc(50% + 1.5%);
  font-size: calc(var(--w) * 0.06);
}

/* spine: the left face */
.cb__spine {
  top: 0;
  left: 0;
  width: var(--d);
  height: var(--h);
  transform: translateX(-50%) rotateY(-90deg);
}
.cb__spine .book__band--head {
  top: 5%;
}
.cb__spine .book__band--foot {
  bottom: 5%;
}
.cb__spine-title {
  top: 14%;
  font-size: calc(var(--d) * 0.42);
}
.cb__spine-mark {
  bottom: 10%;
  font-size: calc(var(--d) * 0.3);
}

/* page block: right and top edges, set slightly inside the boards */
.cb__pages {
  top: 1.5%;
  left: calc(var(--w) - 3px);
  width: calc(var(--d) - 6px);
  height: 97%;
  transform: translateX(-50%) rotateY(90deg);
  background:
    repeating-linear-gradient(90deg, #efe7d6 0 1px, #d9cfbb 1px 2px),
    #ebe3d2;
}
.cb__top {
  top: 0;
  left: 1%;
  width: calc(var(--w) - 4%);
  height: calc(var(--d) - 6px);
  transform: translateY(-50%) rotateX(90deg);
  background: repeating-linear-gradient(0deg, #efe7d6 0 1px, #d9cfbb 1px 2px);
}
.cb__back {
  inset: 0;
  transform: rotateY(180deg) translateZ(calc(var(--d) / 2));
}

.cb__shadow {
  position: absolute;
  left: 4%;
  right: -6%;
  bottom: -6%;
  height: 10%;
  background: radial-gradient(closest-side, rgb(0 0 0 / 0.35), transparent);
  filter: blur(6px);
  transform: translateZ(-1px);
  z-index: -1;
}
</style>
