<script setup lang="ts">
/**
 * "The work": a plain click-to-expand grid (the slot Root Food uses for dishes).
 * Desktop: two rows of seven square tiles, so every row is full. Mobile: two
 * columns. Clicking a tile opens WorkLightbox, which FLIPs from the tile.
 */
import { work } from '~/content/work'

defineProps<{ heading: string }>()
const book = useBook()

function open(index: number) {
  book.state.galleryIndex = index
}
</script>

<template>
  <div class="gallery">
    <div class="gallery__head">
      <h3 class="label gallery__heading">{{ heading }}</h3>
      <p class="gallery__hint label" aria-hidden="true">Click to expand</p>
    </div>

    <ul class="gallery__grid">
      <li v-for="(item, index) in work" :key="item.id">
        <button
          type="button"
          class="tile"
          :data-work-tile="item.id"
          data-cursor="Expand"
          :aria-label="`${item.title}${item.year ? ', ' + item.year : ''}. Open larger view`"
          @click="open(index)"
        >
          <span class="tile__back" aria-hidden="true" />
          <span class="tile__media" :data-flip-id="`work-${item.id}`">
            <MediaImage :id="item.image" compact sizes="lg:16vw 50vw" />
          </span>
          <span class="tile__text" aria-hidden="true">
            <span class="tile__title">{{ item.title }}</span>
            <span class="tile__meta label">{{ item.meta }}<template v-if="item.year"> · {{ item.year }}</template></span>
            <span v-if="item.logos" class="tile__logos">
              <LogoMark v-for="l in item.logos" :key="l" :slug="l" :size="24" />
            </span>
          </span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* ----- vertical / mobile: two columns ----- */
.gallery {
  position: relative;
  padding: 0 var(--gutter) 24px;
}
.gallery__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.gallery__heading {
  color: var(--accent);
}
.gallery__hint {
  padding: 8px 11px 7px;
  border: 1px solid currentColor;
  border-radius: 999px;
}
.gallery__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px 14px;
}

.tile {
  position: relative;
  display: block;
  width: 100%;
  text-align: left;
}
.tile__back {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  aspect-ratio: 1;
  background: var(--ink-deep);
  transform: scale(0.9);
  opacity: 0;
  transition:
    transform 0.6s var(--ease-out-expo),
    opacity 0.3s;
}
.tile__media {
  position: relative;
  display: block;
  transition: transform 0.6s var(--ease-out-expo);
}
.tile:hover .tile__back,
.tile:focus-visible .tile__back {
  opacity: 1;
  transform: scale(1.08);
}
.tile:hover .tile__media,
.tile:focus-visible .tile__media {
  transform: scale(0.94);
}
.tile:focus-visible {
  outline-offset: 14px;
}
.tile__text {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 12px;
}
.tile__title {
  font-size: 17px;
  line-height: 1.15;
}
.tile__meta {
  color: var(--muted);
}
.tile__logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: 4px;
}

/* ----- desktop book: two full rows of seven ----- */
html.is-h .gallery {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100vh;
  padding: calc(80 * var(--u)) calc(90 * var(--u)) calc(40 * var(--u));
}
html.is-h .gallery__head {
  margin-bottom: calc(40 * var(--u));
}
html.is-h .gallery__grid {
  grid-template-columns: repeat(7, calc(200 * var(--u)));
  gap: calc(44 * var(--u)) calc(30 * var(--u));
}
html.is-h .tile__title {
  font-size: max(14px, calc(16 * var(--u)));
  min-height: 2.3em;
}
</style>
