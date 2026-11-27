// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  ssr: true,
  modules: ['@nuxt/fonts', '@nuxt/image', '@nuxt/eslint'],
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css', '~/assets/css/spines.css'],

  // Free Google Fonts stand-ins for Root Food's licensed faces.
  // To swap in licensed fonts: drop the files in /public/fonts, declare
  // them in assets/css/tokens.css and change the --font-* variables there.
  fonts: {
    defaults: { weights: [400], styles: ['normal'], subsets: ['latin'] },
    families: [
      { name: 'Libre Caslon Condensed', provider: 'google', weights: [400] },
      { name: 'Instrument Serif', provider: 'google', weights: [400], styles: ['normal', 'italic'] },
      { name: 'Inter Tight', provider: 'google', weights: [400, 500] },
    ],
  },

  image: { quality: 80, format: ['avif', 'webp'] },

  runtimeConfig: {
    // Server-only. Read from RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL at runtime.
    resendApiKey: process.env.RESEND_API_KEY || '',
    contactToEmail: process.env.CONTACT_TO_EMAIL || '',
    contactFromEmail: process.env.CONTACT_FROM_EMAIL || '',
    public: {
      enableBookProposal: process.env.ENABLE_BOOK_PROPOSAL === 'true',
      siteUrl: process.env.SITE_URL || 'https://adamwilson.example',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  // Nitro auto-detects Vercel at build time (vercel preset); NITRO_PRESET overrides.
  // Pre-compressed static assets. Cast: Nuxt's schema only knows Nitro's full
  // config type when the Nitro type registry is loaded, which nuxt.config isn't.
  nitro: { compressPublicAssets: { gzip: true, brotli: true } } as Record<string, unknown>,
  typescript: { strict: true },
})
