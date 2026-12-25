<script setup lang="ts">
const items = [
  { label: 'Profilim', to: '/account' },
  { label: 'Adreslerim', to: '/account/addresses' },
]
</script>

<template>
  <div class="layout">
    <TheHeader />

    <div class="account-layout">
      <nav class="account-layout__nav" aria-label="Hesap menüsü">
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="account-layout__link"
          exact-active-class="account-layout__link--active"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <main class="account-layout__content">
        <slot />
      </main>
    </div>

    <TheFooter />
    <TheToast />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.account-layout { flex: 1; display: grid; grid-template-columns: 220px 1fr; gap: var(--space-5); max-width: 1200px; width: 100%; margin: 0 auto; padding: var(--space-5) var(--space-3); }
.account-layout__nav { display: flex; flex-direction: column; gap: var(--space-1); align-self: start; }
.account-layout__link { padding: var(--space-2) var(--space-3); font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; border-left: 2px solid transparent; }
.account-layout__link:hover { background: #f7f7f7; }
.account-layout__link--active { border-left-color: var(--color-primary); font-weight: 600; }
@media (max-width: 700px) {
  .account-layout { grid-template-columns: 1fr; gap: var(--space-3); }
  .account-layout__nav { flex-direction: row; overflow-x: auto; }
  .account-layout__link { border-left: none; border-bottom: 2px solid transparent; white-space: nowrap; }
  .account-layout__link--active { border-bottom-color: var(--color-primary); }
}
</style>
