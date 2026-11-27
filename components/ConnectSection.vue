<script setup lang="ts">
/**
 * Chapter 05, Connect. Composition follows the reference's contact chapter
 * (giant title, big serif lines with italic values, small labels), with
 * Adam's four contact paths, each opening a short form in a drawer.
 */
import { computed } from 'vue'
import { contactPaths, socials, footer, site } from '~/content/config'
import { connectChapter } from '~/content/chapters'

defineProps<{ index: number }>()
const config = useRuntimeConfig()
const book = useBook()

const paths = computed(() =>
  contactPaths.filter((p) => !p.flag || config.public[p.flag] === true),
)
</script>

<template>
  <section
    :id="connectChapter.id"
    class="connect r-surface"
    data-register="surface"
    :data-spine-index="index"
    data-anchor="end"
    aria-labelledby="connect-title"
    data-chapter
  >
    <h2 id="connect-title" class="ff-display connect__title" :aria-label="`Chapter ${connectChapter.number}: Connect`">
      <span data-reveal="title" aria-hidden="true">Connect</span>
    </h2>

    <div class="connect__paths">
      <p class="label connect__label" data-reveal="text">Get in touch</p>
      <ul>
        <li v-for="p in paths" :key="p.id">
          <button
            type="button"
            class="connect__path"
            aria-haspopup="dialog"
            data-cursor="Write"
            @click="book.state.contactPath = p.id"
          >
            <span class="connect__path-label">{{ p.label }}</span>
            <template v-if="p.note">
              <span class="connect__dash" aria-hidden="true"> — </span>
              <em class="connect__path-note">{{ p.note }}</em>
            </template>
            <span v-else class="connect__path-note" aria-hidden="true"> →</span>
          </button>
        </li>
      </ul>
    </div>

    <div class="connect__social">
      <p class="label connect__label" data-reveal="text">Elsewhere</p>
      <ul>
        <li v-for="s in socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener" class="connect__social-link">
            <em>{{ s.label }}</em><span class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>

    <footer class="connect__footer">
      <p class="connect__footer-name">{{ site.name }}</p>
      <p>{{ site.role }}</p>
      <p class="connect__meta">{{ footer.photoCredits }}</p>
      <p class="connect__meta">
        <a :href="footer.privacyHref">Privacy policy</a>
        <span aria-hidden="true"> — </span>
        <span>© {{ footer.year }} {{ site.name }}</span>
      </p>
    </footer>
  </section>
</template>

<style scoped>
.connect {
  position: relative;
  background: var(--bg);
  color: var(--ink);
  padding: 96px var(--gutter) 40px;
  display: grid;
  gap: 56px;
}
.connect__title {
  font-size: calc(100vw / 390 * 74);
  line-height: 0.85;
}
.connect__label {
  margin-bottom: 18px;
  color: var(--muted);
}
.connect__path {
  display: block;
  width: 100%;
  padding: 6px 0;
  text-align: left;
  font-size: 34px;
  line-height: 1.05;
}
.connect__path-note {
  color: var(--muted);
}
.connect__path:hover .connect__path-label,
.connect__path:focus-visible .connect__path-label {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.12em;
}
.connect__social-link {
  font-size: 34px;
  line-height: 1.1;
}
.connect__social-link:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
}
.connect__footer {
  font-size: 17px;
  line-height: 1.3;
}
.connect__footer-name {
  font-family: var(--font-sans);
  text-transform: uppercase;
  font-size: 12px;
  margin-bottom: 4px;
}
.connect__meta {
  color: var(--muted);
}
.connect__meta a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* ----- desktop book -----
 * Exactly the open window beside four stacked spines, so at the end of the
 * book Connect's own spine settles onto the stack and nothing hides under it.
 */
html.is-h .connect {
  flex: none;
  width: calc(100vw - 4 * var(--band));
  height: 100vh;
  padding: 0;
  display: block;
}
html.is-h .connect__title {
  position: absolute;
  top: calc(80 * var(--u));
  left: calc(var(--band) + 60 * var(--u));
  font-size: calc(196 * var(--u));
  white-space: nowrap;
}
html.is-h .connect__paths {
  position: absolute;
  left: calc(var(--band) + 66 * var(--u));
  bottom: calc(60 * var(--u));
}
html.is-h .connect__path,
html.is-h .connect__social-link {
  font-size: calc(48.6 * var(--u));
}
html.is-h .connect__label {
  margin-bottom: calc(26 * var(--u));
}
html.is-h .connect__social {
  position: absolute;
  top: calc(380 * var(--u));
  right: calc(70 * var(--u));
  width: calc(260 * var(--u));
}
html.is-h .connect__footer {
  position: absolute;
  right: calc(70 * var(--u));
  bottom: calc(60 * var(--u));
  width: calc(260 * var(--u));
  font-size: max(14px, calc(17.1 * var(--u)));
}
</style>
