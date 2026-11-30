<script setup lang="ts">
/**
 * Work: a sticky year rail beside role cards, newest first. The rail
 * highlights the role in view; clicking a year jumps to that role.
 * Each card is an editorial spread that alternates between two asymmetric
 * compositions (photo left with an oversized headline beside it / text left
 * with the photo dropped lower right): header line, summary, three stat
 * callouts (Atimi: a list), logo row, "Owned" pills, and a "More" toggle
 * (button, aria-expanded, animated height via grid rows).
 */
import { onMounted, onBeforeUnmount, reactive, ref } from 'vue'
import { roles } from '~/content/work'

const s = useSite()
const activeId = ref(roles[0]!.id)
const open = reactive<Record<string, boolean>>({})
let tops: { id: string; top: number }[] = []

function measure() {
  const y = s.scroll()
  tops = roles.map((r) => ({ id: r.id, top: (document.getElementById(`role-${r.id}`)?.getBoundingClientRect().top ?? 0) + y }))
}
function update(y: number) {
  const line = y + window.innerHeight * 0.4
  let cur = roles[0]!.id
  for (const t of tops) if (t.top <= line) cur = t.id
  if (cur !== activeId.value) activeId.value = cur
}
function toggle(id: string) {
  open[id] = !open[id]
  // card heights change: re-measure after the expand settles
  setTimeout(() => s.measureAll(), 650)
}

let offs: (() => void)[] = []
onMounted(() => {
  offs = [s.onMeasure(measure), s.onTick(update)]
  measure()
  update(s.scroll())
})
onBeforeUnmount(() => offs.forEach((f) => f()))
</script>

<template>
  <section id="work" class="work section r-surface" aria-labelledby="work-title">
    <div class="wrap">
      <h2 id="work-title" class="work__title" data-reveal="title">Work</h2>
      <div class="work__layout">
        <nav class="rail" aria-label="Timeline">
          <ol class="rail__list">
            <li v-for="r in roles" :key="r.id">
              <a
                :href="`#role-${r.id}`"
                class="rail__year"
                :class="{ 'is-active': activeId === r.id }"
                :aria-current="activeId === r.id ? 'step' : undefined"
              >
                <span class="rail__num" aria-hidden="true">{{ r.railYear }}</span>
                <span class="sr-only">{{ r.company }}{{ r.years ? `, ${r.years}` : '' }}</span>
              </a>
            </li>
          </ol>
        </nav>

        <ol class="roles">
          <li
            v-for="(r, idx) in roles"
            :id="`role-${r.id}`"
            :key="r.id"
            class="card"
            :class="idx % 2 === 0 ? 'is-a' : 'is-b'"
          >
            <figure class="card__fig" data-reveal="up">
              <MediaImage :id="r.image" sizes="100vw lg:30vw" />
              <figcaption class="card__cap label">{{ r.company }}<template v-if="r.years"> · {{ r.years }}</template></figcaption>
            </figure>

            <div class="card__text">
              <h3 class="card__head">
                <span class="card__company" data-reveal="title">{{ r.company }}</span>
                <span class="card__meta label">
                  <span>{{ r.role }}</span><template v-if="r.years"><span aria-hidden="true"> · </span><span>{{ r.years }}</span></template>
                </span>
              </h3>
              <p class="card__summary" data-reveal="text">{{ r.summary }}</p>
            </div>

            <ul v-if="r.stats" class="stats" data-reveal="up">
              <li v-for="(st, i) in r.stats" :key="i" class="stat">
                <span class="stat__value" data-count>{{ st.value }}</span>
                <span v-if="st.label" class="stat__label">{{ st.label }}</span>
              </li>
            </ul>
            <ul v-else-if="r.list" class="firsts" data-reveal="up">
              <li v-for="(item, i) in r.list" :key="i"><span class="firsts__n label" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>{{ item }}</li>
            </ul>

            <div class="card__foot">
              <LogoRow class="card__logos" :slugs="r.logos" :size="34" :label="`${r.company} clients and partners`" />

              <div v-if="r.owned" class="owned">
                <span class="label owned__label">Owned</span>
                <ul class="owned__list">
                  <li v-for="o in r.owned" :key="o" class="pill">{{ o }}</li>
                </ul>
              </div>

              <template v-if="r.more">
                <button
                  type="button"
                  class="more label"
                  :aria-expanded="!!open[r.id]"
                  :aria-controls="`more-${r.id}`"
                  @click="toggle(r.id)"
                >
                  {{ open[r.id] ? 'Less' : 'More' }} <span class="more__icon" aria-hidden="true">{{ open[r.id] ? '−' : '+' }}</span>
                </button>
                <div :id="`more-${r.id}`" class="more__panel" :class="{ 'is-open': open[r.id] }" :inert="!open[r.id] || undefined">
                  <div class="more__inner">
                    <p class="more__text">{{ r.more }}</p>
                  </div>
                </div>
              </template>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.work {
  background: var(--bg);
  color: var(--ink);
  border-top: 1px solid var(--line);
}
.work__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(96px, 22vw, 360px);
  line-height: 0.8;
  margin-left: -0.04em;
  margin-bottom: clamp(40px, 6vw, 88px);
}
.work__layout {
  display: grid;
  gap: 24px;
}

/* ----- year rail ----- */
.rail {
  position: sticky;
  top: var(--header-h);
  z-index: 5;
  margin-inline: calc(-1 * var(--gutter));
  padding: 10px var(--gutter);
  background: color-mix(in srgb, var(--bg) 94%, transparent);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line);
  overflow-x: auto;
  scrollbar-width: none;
}
.rail__list {
  display: flex;
  gap: 18px;
}
.rail__year {
  display: block;
  padding: 4px 0;
  font-family: var(--font-display);
  font-size: 20px;
  line-height: 1;
  color: var(--muted);
  transition: color 0.4s;
}
.rail__year.is-active {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}

/* ----- cards ----- */
.roles {
  display: grid;
}
.card {
  position: relative;
  padding-block: 48px 56px;
  border-top: 1px solid var(--line);
  scroll-margin-top: calc(var(--header-h) + 64px);
}
.card:first-child {
  border-top: 0;
  padding-top: 8px;
}

/* photo with a small caption, Root-style; alternates sides on mobile */
.card__fig {
  position: relative;
  width: 78%;
  margin: 0 0 28px;
}
.card.is-b .card__fig {
  margin-left: auto;
}
.card__cap {
  display: block;
  margin-top: 10px;
  color: var(--muted);
  letter-spacing: 0.04em;
}
.card__head {
  display: block;
  margin-bottom: 18px;
}
.card__company {
  display: block;
  font-family: var(--font-display);
  text-transform: uppercase;
  /* sized so the longest name ("Technologies") fits its column */
  font-size: clamp(42px, 5vw, 92px);
  line-height: 0.86;
  margin-bottom: 14px;
}
.card__meta {
  display: block;
  color: var(--muted);
  letter-spacing: 0.04em;
}
.card__summary {
  font-size: clamp(21px, 1.9vw, 27px);
  line-height: 1.22;
  max-width: 36ch;
  margin-bottom: 32px;
}

/* stat callouts: number in the display face, label small and muted */
.stats {
  display: grid;
  gap: 22px;
  margin: 0 0 32px;
  padding-block: 24px;
  border-block: 1px solid var(--line);
}
.stat__value {
  display: block;
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(36px, 3.4vw, 50px);
  line-height: 0.95;
  font-variant-numeric: tabular-nums;
}
.stat__label {
  display: block;
  margin: 8px 0 0;
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.35;
  color: var(--muted);
  max-width: 26ch;
}
.firsts {
  margin-bottom: 32px;
  border-top: 1px solid var(--line);
}
.firsts li {
  display: grid;
  grid-template-columns: 44px 1fr;
  align-items: baseline;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: clamp(22px, 2.2vw, 34px);
  line-height: 1.1;
}
.firsts__n {
  color: var(--muted);
}
.card__logos {
  margin-bottom: 28px;
}
.owned {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  margin-bottom: 22px;
}
.owned__label {
  color: var(--muted);
}
.owned__list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pill {
  padding: 6px 12px 5px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.2;
}

/* More: animated height via grid rows (instant under reduced motion) */
.more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  letter-spacing: 0.04em;
}
.more__icon {
  font-size: 16px;
  line-height: 1;
}
.more:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.more__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.6s var(--ease-out-expo);
}
.more__panel.is-open {
  grid-template-rows: 1fr;
}
.more__inner {
  overflow: hidden;
}
.more__text {
  padding-top: 10px;
  font-size: 18px;
  line-height: 1.35;
  max-width: 54ch;
}

@media (min-width: 720px) {
  .stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }
}
@media (min-width: 1024px) {
  .work__layout {
    grid-template-columns: 160px minmax(0, 1fr);
    gap: clamp(40px, 6vw, 112px);
  }
  .rail {
    align-self: start;
    top: calc(var(--header-h) + 48px);
    margin: 0;
    padding: 0;
    background: none;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border: 0;
    overflow: visible;
  }
  .rail__list {
    flex-direction: column;
    gap: 6px;
    border-left: 1px solid var(--line);
  }
  .rail__year {
    position: relative;
    padding: 8px 0 8px 22px;
    font-size: 30px;
    text-decoration: none !important;
  }
  .rail__year::before {
    content: '';
    position: absolute;
    left: -1px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--ink);
    transform: scaleY(0);
    transition: transform 0.5s var(--ease-out-expo);
  }
  .rail__year.is-active::before {
    transform: scaleY(1);
  }
  .rail__year:hover {
    color: var(--ink);
  }
  .card {
    padding-block: clamp(64px, 8vw, 120px);
    scroll-margin-top: calc(var(--header-h) + 32px);
  }
  /*
   * Editorial spreads on a 12-column grid, alternating:
   *  A: photo left (cols 1–5), text right (cols 6–12), headline set very large
   *  B: text left (cols 1–7); the photo drops lower on the right (cols 8–12)
   * Stats run the full width as big figures below both.
   */
  .card {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: clamp(16px, 2vw, 32px);
    align-items: start;
  }
  .card__fig {
    width: auto;
    margin: 0;
  }
  .card.is-a .card__fig {
    grid-column: 1 / 6;
    grid-row: 1 / span 2;
  }
  .card.is-a .card__text {
    grid-column: 6 / 13;
    grid-row: 1;
    padding-top: clamp(40px, 7vw, 120px);
    padding-left: clamp(8px, 1.5vw, 24px);
  }
  .card.is-a .card__foot {
    grid-column: 6 / 13;
    grid-row: 2;
    padding-left: clamp(8px, 1.5vw, 24px);
    align-self: end;
  }
  .card.is-b .card__text {
    grid-column: 1 / 8;
    grid-row: 1;
  }
  .card.is-b .card__fig {
    grid-column: 8 / 13;
    grid-row: 1 / span 2;
    margin-top: clamp(64px, 9vw, 160px);
  }
  .card.is-b .card__foot {
    grid-column: 1 / 7;
    grid-row: 2;
  }
  .card .stats,
  .card .firsts {
    grid-column: 1 / 13;
    grid-row: 3;
    margin: clamp(40px, 5vw, 72px) 0 0;
  }
  .card .stat__value {
    font-size: clamp(40px, 3.8vw, 62px);
  }
  .card.is-b .firsts {
    grid-column: 1 / 13;
  }
}
</style>
