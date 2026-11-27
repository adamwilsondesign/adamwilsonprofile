<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'
import { chapters } from '~/content/chapters'
import { site } from '~/content/config'
import { initReveals, initParallax } from '~/composables/useReveal'

const config = useRuntimeConfig()
const book = useBook()
const header = ref<{ setWindow: (l: number, r: number) => void } | null>(null)

// Set the layout mode and loading state before first paint (no layout flash).
useHead({
  title: site.title,
  script: [
    {
      tagPosition: 'head',
      innerHTML: `(function(d){d.classList.add('js','is-loading');if(matchMedia('${H_QUERY}').matches)d.classList.add('is-h')})(document.documentElement)`,
    },
  ],
})

useSeoMeta({
  title: site.title,
  description: site.description,
  ogTitle: site.title,
  ogDescription: site.description,
  ogType: 'website',
  ogUrl: config.public.siteUrl,
  ogImage: `${config.public.siteUrl}/og.png`, // TODO: Adam: replace public/og.png
  twitterCard: 'summary_large_image',
  themeColor: '#F4F1EA',
})

onMounted(async () => {
  book.init()
  await book.whenReady()
  // Hero: the name grows up out of the page, then the small type settles in
  if (!book.state.reduced) {
    gsap.fromTo(
      '[data-hero-char]',
      { scaleY: 0, transformOrigin: '50% 100%' },
      { scaleY: 1, duration: 1.3, ease: 'expo.out', stagger: 0.05 },
    )
    gsap.fromTo('[data-hero-fade]', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'expo.out', delay: 0.5 })
  }
  initReveals()
  initParallax()
  book.onMeasure(() => initParallax())
})
</script>

<template>
  <div class="app">
    <a class="skip-link label" href="#main">Skip to content</a>
    <AppLoader />
    <AppCursor />
    <SiteHeader ref="header" />
    <SpineBands @window="(l, r) => header?.setWindow(l, r)" />
    <MenuOverlay />

    <main id="main" class="track" tabindex="-1">
      <HeroSection />
      <ChapterSection v-for="(chapter, i) in chapters" :key="chapter.id" :chapter="chapter" :index="i" />
      <ConnectSection :index="chapters.length" />
    </main>

    <WorkLightbox />
    <ContactDrawer />
  </div>
</template>

<style>
html.is-loading {
  overflow: hidden;
}
html.is-h .track {
  display: flex;
  width: max-content;
  height: 100vh;
}
.track:focus {
  outline: none;
}
</style>
