export default defineNuxtConfig({
  compatibilityDate: '2025-07-15', // kendi dosyandaki değeri koru
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  // Alt klasörlerdeki bileşenler önek olmadan kullanılsın: <BaseButton />
  components: [{ path: '~/components', pathPrefix: false }],

  // API adresi .env dosyasındaki NUXT_PUBLIC_API_BASE ile değiştirilebilir
  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:3001/api',
    },
  },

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