<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

defineProps<Props>()
</script>

<template>
  <NuxtLink :to="`/product/${product.id}`" class="card">
    <div class="card__image" :style="{ background: product.color }">
      <span v-if="product.oldPrice" class="card__tag">İNDİRİM</span>
    </div>
    <ProductCardInfo :name="product.name" :price="product.price" :old-price="product.oldPrice" />
  </NuxtLink>
</template>

<style scoped>
.card { display: block; }
.card__image { position: relative; aspect-ratio: 3 / 4; }
.card__tag { position: absolute; top: var(--space-2); left: var(--space-2); background: var(--color-sale); color: var(--color-bg); font-size: 11px; letter-spacing: 0.05em; padding: 2px var(--space-2); }
</style>
