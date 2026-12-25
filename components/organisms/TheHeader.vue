<script setup lang="ts">
const route = useRoute()
const cart = useCartStore()
const { isLoggedIn } = useAuth()
const { data: categories } = useCategories()

const menuOpen = ref(false)

// Menü başlıkları API'deki kategorilerden gelir
const menuItems = computed(() =>
  (categories.value ?? []).slice(0, 6).map((c) => ({ label: c.name, to: `/category/${c.slug}` })),
)

// Sayfa değişince mobil menü kapansın
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)

function onSearch(text: string): void {
  navigateTo({ path: '/search', query: { q: text } })
}
</script>

<template>
  <header class="header">
    <button
      type="button"
      class="header__burger"
      :aria-label="menuOpen ? 'Menüyü kapat' : 'Menüyü aç'"
      :aria-expanded="menuOpen"
      @click="menuOpen = !menuOpen"
    >
      <BaseIcon :name="menuOpen ? 'close' : 'menu'" />
    </button>

    <Logo class="header__logo" />

    <nav :class="['header__nav', { 'header__nav--open': menuOpen }]" aria-label="Ana menü">
      <NuxtLink v-for="item in menuItems" :key="item.to" :to="item.to" class="header__link">
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="header__search">
      <SearchBar @search="onSearch" />
    </div>

    <div class="header__icons">
      <!-- Giriş durumu sadece tarayıcıda bilinir, sunucu ile tarayıcı HTML'i aynı kalsın diye ClientOnly -->
      <ClientOnly>
        <IconLink
          :to="isLoggedIn ? '/account' : '/login'"
          icon="user"
          :label="isLoggedIn ? 'Hesabım' : 'Giriş yap'"
        />
        <template #fallback>
          <IconLink to="/login" icon="user" label="Giriş yap" />
        </template>
      </ClientOnly>
      <IconLink to="/cart" icon="bag" label="Sepetim" :count="cart.totalCount" />
    </div>
  </header>
</template>

<style scoped>
.header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-4); padding: var(--space-3) var(--space-5); border-bottom: 1px solid var(--color-border); background: var(--color-bg); }
.header__burger { display: none; background: none; border: none; cursor: pointer; color: var(--color-primary); }
.header__nav { display: flex; gap: var(--space-4); flex-wrap: wrap; }
.header__link { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; }
.header__link:hover, .header__link.router-link-active { text-decoration: underline; }
.header__icons { display: flex; align-items: center; gap: var(--space-3); }

@media (max-width: 900px) {
  .header { padding: var(--space-3); gap: var(--space-3); }
  .header__burger { display: inline-flex; order: 1; }
  .header__logo { order: 2; margin-right: auto; }
  .header__icons { order: 3; }
  .header__search { order: 4; width: 100%; }
  .header__search :deep(.search-bar) { max-width: none; }
  .header__nav { order: 5; display: none; width: 100%; flex-direction: column; gap: 0; }
  .header__nav--open { display: flex; }
  .header__link { padding: var(--space-3) 0; border-top: 1px solid var(--color-border); }
}
</style>
