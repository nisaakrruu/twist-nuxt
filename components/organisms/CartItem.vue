<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
}

defineProps<Props>()

defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
}>()
</script>

<template>
  <div class="item">
    <NuxtLink :to="`/product/${item.product.id}`">
      <div class="item__image" :style="{ background: item.product.color }"></div>
    </NuxtLink>

    <div class="item__info">
      <p>{{ item.product.name }}</p>
      <p v-if="item.size" class="item__size">Beden: {{ item.size }}</p>
      <Price :value="item.product.price" :old-value="item.product.oldPrice" />
      <QuantitySelector
        :model-value="item.quantity"
        @update:model-value="$emit('update-quantity', $event)"
      />
    </div>

    <div class="item__side">
      <Price :value="item.product.price * item.quantity" />
      <BaseButton variant="text" size="sm" @click="$emit('remove')">Kaldır</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.item { display: grid; grid-template-columns: 90px 1fr auto; gap: var(--space-3); padding: var(--space-3) 0; border-bottom: 1px solid var(--color-border); }
.item__image { width: 90px; aspect-ratio: 3 / 4; }
.item__info { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2); font-size: 14px; }
.item__size { color: var(--color-muted); font-size: 13px; }
.item__side { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; }
</style>
