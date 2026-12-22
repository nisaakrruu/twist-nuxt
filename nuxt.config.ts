export default defineNuxtConfig({
  compatibilityDate: '2025-07-15', // kendi dosyandaki değeri bırak
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  // Alt klasörlerdeki bileşenler önek olmadan kullanılsın: <BaseButton />
  components: [{ path: '~/components', pathPrefix: false }],

  typescript: {
    strict: true,
    typeCheck: true,
  },

  app: {
    head: {
      title: 'Twist',
      htmlAttrs: { lang: 'tr' },
    },
  },
})