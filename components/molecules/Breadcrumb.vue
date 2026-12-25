<script setup lang="ts">
interface Crumb {
  label: string
  to?: string
}

interface Props {
  items: Crumb[]
}

defineProps<Props>()
</script>

<template>
  <nav class="crumbs" aria-label="Sayfa yolu">
    <template v-for="(item, i) in items" :key="item.label">
      <NuxtLink v-if="item.to" :to="item.to" class="crumbs__link">{{ item.label }}</NuxtLink>
      <span v-else class="crumbs__current">{{ item.label }}</span>
      <span v-if="i < items.length - 1" class="crumbs__sep">/</span>
    </template>
  </nav>
</template>

<style scoped>
.crumbs { display: flex; flex-wrap: wrap; gap: var(--space-2); font-size: 13px; color: var(--color-muted); }
.crumbs__link:hover { color: var(--color-primary); text-decoration: underline; }
.crumbs__current { color: var(--color-text); }
</style>
