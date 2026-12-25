<script setup lang="ts">
import type { Product, ProductSort } from '~/types'

interface Props {
  products: Product[]
  loading: boolean
  failed: boolean
  total: number
  totalPages: number
}

defineProps<Props>()

const sort = defineModel<ProductSort | ''>('sort', { default: '' })
const page = defineModel<number>('page', { default: 1 })

defineEmits<{ retry: [] }>()

function onSort(value: string): void {
  sort.value = isProductSort(value) ? value : ''
}
</script>

<template>
  <section>
    <div v-if="failed" class="listing__state">
      <p>Ürünler yüklenemedi.</p>
      <BaseButton @click="$emit('retry')">Tekrar Dene</BaseButton>
    </div>

    <template v-else>
      <div class="listing__toolbar">
        <p class="listing__count">{{ loading ? 'Yükleniyor...' : `${total} ürün` }}</p>
        <BaseSelect label="Sırala" :options="SORT_OPTIONS" :model-value="sort" @update:model-value="onSort" />
      </div>

      <p v-if="!loading && products.length === 0" class="listing__state">Aradığınız ürün bulunamadı.</p>
      <ProductGrid v-else :products="products" :loading="loading" />

      <Pagination v-model="page" :total-pages="totalPages" />
    </template>
  </section>
</template>

<style scoped>
.listing__toolbar { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4); flex-wrap: wrap; }
.listing__count { font-size: 13px; color: var(--color-muted); }
.listing__state { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); padding: var(--space-4) 0; }
</style>
