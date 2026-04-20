// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2026-04-20',
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  devtools: { enabled: true }
})
