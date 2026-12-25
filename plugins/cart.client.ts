// Sepeti tarayıcı belleğinden yükler ve değişince kaydeder.
// Sunucuyla istemci HTML'i aynı kalsın diye yükleme sayfa ekrana basıldıktan sonra yapılır.
export default defineNuxtPlugin((nuxtApp) => {
  const cart = useCartStore()

  nuxtApp.hook('app:mounted', () => {
    cart.load()
    watch(() => cart.items, () => cart.save(), { deep: true })
  })
})
