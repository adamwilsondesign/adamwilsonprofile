<script setup lang="ts">
import { sideProjects } from '~/content/side-projects'
</script>

<template>
  <section id="side-projects" class="side section r-surface" aria-labelledby="side-title">
    <div class="wrap">
      <h2 id="side-title" class="side__title" data-reveal="title">Built on the side</h2>
      <ul class="side__grid">
        <li v-for="p in sideProjects" :key="p.id" class="proj" data-reveal="up">
          <div class="proj__img">
            <MediaImage :id="p.image" sizes="100vw md:33vw" />
          </div>
          <h3 class="proj__name">{{ p.name }}</h3>
          <p class="proj__stat">
            <template v-for="(seg, i) in p.stat" :key="i"><strong v-if="seg.strong">{{ seg.text }}</strong><template v-else>{{ seg.text }}</template></template>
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
  font-size: clamp(56px, 9vw, 136px);
  line-height: 0.9;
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
@media (min-width: 900px) {
  .side__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(28px, 3vw, 56px);
  }
}
</style>
