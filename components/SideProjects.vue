<script setup lang="ts">
import { sideProjects } from '~/content/side-projects'
</script>

<template>
  <section id="side-projects" class="side section r-surface" aria-labelledby="side-title">
    <div class="wrap">
      <h2 id="side-title" class="side__title" data-reveal="title">Built on the side</h2>
      <ul class="side__grid">
        <li v-for="(p, i) in sideProjects" :key="p.id" class="proj" :class="`proj--${i}`" data-reveal="up">
          <div class="proj__img">
            <MediaImage :id="p.image" sizes="100vw md:33vw" />
          </div>
          <h3 class="proj__name">{{ p.name }}</h3>
          <p class="proj__stat">
            <template v-for="(seg, k) in p.stat" :key="k"><strong v-if="seg.strong">{{ seg.text }}</strong><template v-else>{{ seg.text }}</template></template>
          </p>
          <p class="proj__text">{{ p.text }}</p>
          <a v-if="p.href" :href="p.href" class="proj__link label" target="_blank" rel="noopener">
            Visit {{ p.name }} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.side {
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.side__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(56px, 10.5vw, 176px);
  line-height: 0.86;
  max-width: 9ch;
  margin-bottom: clamp(40px, 6vw, 88px);
}
.side__grid {
  display: grid;
  gap: 56px;
}
.proj__img {
  margin-bottom: 22px;
}
.proj__name {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(34px, 3.4vw, 48px);
  line-height: 0.95;
  margin-bottom: 10px;
}
.proj__stat {
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.4;
  color: var(--muted);
  margin-bottom: 14px;
}
.proj__stat strong {
  color: var(--ink);
  font-weight: 500;
}
.proj__text {
  font-size: 19px;
  line-height: 1.3;
  max-width: 34ch;
}
.proj__link {
  display: inline-block;
  margin-top: 18px;
  padding: 10px 16px 9px;
  border: 1px solid var(--ink);
  border-radius: 999px;
  transition:
    background-color 0.3s,
    color 0.3s;
}
.proj__link:hover {
  background: var(--ink);
  color: var(--bg);
}
/*
 * Uneven editorial layout on a 12-column grid: the first project leads large
 * on the left, the second drops lower on the right, the third sits offset
 * beneath, between them.
 */
@media (min-width: 900px) {
  .side__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: clamp(16px, 2vw, 32px);
    row-gap: 0;
    align-items: start;
  }
  .proj--0 {
    grid-column: 1 / 8;
  }
  .proj--0 .proj__name {
    font-size: clamp(48px, 5.6vw, 92px);
  }
  .proj--1 {
    grid-column: 9 / 13;
    margin-top: clamp(120px, 16vw, 280px);
  }
  .proj--2 {
    grid-column: 5 / 10;
    margin-top: clamp(56px, 6vw, 104px);
  }
  .proj--2 .proj__img {
    width: 82%;
  }
}
</style>
