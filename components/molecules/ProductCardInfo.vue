<script setup lang="ts">
interface Props {
  name: string
  price: number
  oldPrice?: number | null
}

withDefaults(defineProps<Props>(), {
  oldPrice: null,
})
</script>

<template>
  <div class="info">
    <p class="info__name">{{ name }}</p>
    <Price :value="price" :old-value="oldPrice" />
  </div>
</template>

<style scoped>
.info { display: flex; flex-direction: column; gap: var(--space-1); padding-top: var(--space-2); }
.info__name { font-size: 14px; }
</style>
