<script setup lang="ts">
/**
 * Contact: a big headline and three buttons, each opening the short form in
 * a drawer. The editors' path stays behind ENABLE_BOOK_PROPOSAL. Footer below.
 */
import { computed } from 'vue'
import { contact } from '~/content/copy'
import { contactPaths, socials, footer, site } from '~/content/config'

const config = useRuntimeConfig()
const s = useSite()
const paths = computed(() => contactPaths.filter((p) => !p.flag || config.public[p.flag] === true))
</script>

<template>
  <section id="contact" class="contact section r-surface" aria-labelledby="contact-title">
    <div class="wrap">
      <h2 id="contact-title" class="contact__title" data-reveal="title">{{ contact.heading }}</h2>
      <ul class="contact__paths">
        <li v-for="(p, i) in paths" :key="p.id">
          <button
            type="button"
            class="contact__btn label"
            :class="{ 'is-primary': i === 0 }"
            aria-haspopup="dialog"
            data-cursor="Write"
            @click="s.state.contactPath = p.id"
          >
            {{ p.label }}
          </button>
        </li>
      </ul>
      <ul class="contact__socials">
        <li v-for="so in socials" :key="so.label">
          <a :href="so.href" target="_blank" rel="noopener">{{ so.label }}<span class="sr-only"> (opens in a new tab)</span></a>
        </li>
      </ul>
    </div>

    <footer class="footer wrap">
      <p class="footer__name label">{{ site.name }}</p>
      <p>{{ site.role }}</p>
      <p v-if="footer.photoCredits" class="footer__meta">{{ footer.photoCredits }}</p>
      <p class="footer__meta">
        <a :href="footer.privacyHref">Privacy policy</a>
        <span aria-hidden="true"> · </span>
        <span>© {{ footer.year }} {{ site.name }}</span>
      </p>
    </footer>
  </section>
</template>

<style scoped>
.contact {
  background: var(--bg);
  color: var(--ink);
  padding-bottom: 40px;
}
.contact__title {
  font-family: var(--font-display);
  text-transform: uppercase;
  font-size: clamp(60px, 15.2vw, 260px);
  line-height: 0.8;
  margin-left: -0.04em;
  white-space: nowrap;
  margin-bottom: clamp(36px, 4vw, 56px);
}
.contact__paths {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 40px;
}
.contact__btn {
  padding: 16px 26px 15px;
  border: 1px solid var(--ink);
  border-radius: 999px;
  letter-spacing: 0.04em;
  transition:
    background-color 0.3s,
    color 0.3s;
}
.contact__btn:hover,
.contact__btn.is-primary {
  background: var(--ink);
  color: var(--bg);
}
.contact__btn.is-primary:hover {
  background: transparent;
  color: var(--ink);
}
.contact__socials {
  display: flex;
  gap: 28px;
  font-style: italic;
  font-size: clamp(24px, 2.4vw, 34px);
}
.contact__socials a:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.12em;
}
.footer {
  display: grid;
  gap: 2px;
  margin-top: clamp(80px, 10vw, 140px);
  padding-top: 24px;
  border-top: 1px solid var(--line);
  font-size: 16px;
  line-height: 1.35;
}
.footer__name {
  margin-bottom: 4px;
}
.footer__meta {
  color: var(--muted);
}
.footer__meta a {
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
