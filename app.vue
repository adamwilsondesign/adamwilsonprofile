<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { gsap } from 'gsap'
import { site } from '~/content/config'
import { initReveals } from '~/composables/useReveal'

const config = useRuntimeConfig()
const s = useSite()

// The menu loads on first use and stays mounted until its close animation ends
const menuMounted = ref(false)
watch(
  () => s.state.menuOpen,
  (on) => {
    if (on) menuMounted.value = true
  },
)

// Loading state and scroll restoration set before first paint
useHead({
  title: site.title,
  script: [
    {
      tagPosition: 'head',
      innerHTML: `(function(d){try{history.scrollRestoration='manual'}catch(e){}d.classList.add('js','is-loading')})(document.documentElement)`,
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
  twitterTitle: site.title,
  twitterDescription: site.description,
  themeColor: '#F4F1EA',
})

onMounted(async () => {
  s.init()
  // Hide the hero type while the loader still covers it, so it can rise in
  if (!s.state.reduced) {
    gsap.set('[data-hero-char]', { scaleY: 0, transformOrigin: '50% 100%' })
    gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 12 })
  }
  await s.whenReady()
  if (!s.state.reduced) {
    // the name grows up out of the photo, letter by letter
    gsap.to('[data-hero-char]', { scaleY: 1, duration: 1.6, ease: 'expo.out', stagger: 0.07, delay: 0.15 })
    gsap.fromTo('[data-hero-bg]', { scale: 1.16 }, { scale: 1, duration: 2.4, ease: 'expo.out' })
    gsap.to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1.2, ease: 'expo.out', delay: 0.6, stagger: 0.08 })
  }
  initReveals()
})
</script>

<template>
  <div class="app">
    <a class="skip-link label" href="#main">Skip to content</a>
    <AppLoader />
    <AppCursor />
    <SiteHeader />
    <LazyMenuOverlay v-if="menuMounted" />

    <main id="main" tabindex="-1">
      <HeroSection />
      <LogoWall />
      <PositioningSection />
      <WorkTimeline />
      <SideProjects />
      <ChefPart />
      <MentorshipSection />
      <BookBanner />
      <ContactSection />
    </main>

    <LazyContactDrawer v-if="s.state.contactPath !== null" />
  </div>
</template>

<style>
html.is-loading {
  overflow: hidden;
}
#main:focus {
  outline: none;
}
</style>
