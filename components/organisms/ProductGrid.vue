<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  products: Product[]
  loading?: boolean
  skeletonCount?: number
}

withDefaults(defineProps<Props>(), {
  loading: false,
  skeletonCount: 8,
})
</script>

<template>
  <div class="grid">
    <template v-if="loading">
      <div v-for="n in skeletonCount" :key="n" class="grid__skeleton">
        <SkeletonBox height="0" class="grid__skeleton-image" />
        <SkeletonBox height="14px" />
        <SkeletonBox height="14px" />
      </div>
    </template>
    <template v-else>
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </template>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--space-4); }
@media (min-width: 700px) { .grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); } }
.grid__skeleton { display: flex; flex-direction: column; gap: var(--space-2); }
.grid__skeleton-image { aspect-ratio: 3 / 4; height: auto !important; padding-bottom: 133%; }
</style>
