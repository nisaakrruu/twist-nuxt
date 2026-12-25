<script setup lang="ts">
interface Props {
  value: number
  oldValue?: number | null
}

const props = withDefaults(defineProps<Props>(), {
  oldValue: null,
})

const current = computed(() => formatPrice(props.value))
const old = computed(() => (props.oldValue !== null ? formatPrice(props.oldValue) : null))
</script>

<template>
  <span class="price">
    <span v-if="old" class="price__old">{{ old }}</span>
    <span :class="['price__current', { 'price__current--sale': old }]">{{ current }}</span>
  </span>
</template>

<style scoped>
.price { display: inline-flex; gap: var(--space-2); align-items: baseline; font-size: 14px; }
.price__old { color: var(--color-muted); text-decoration: line-through; }
.price__current--sale { color: var(--color-sale); font-weight: 600; }
</style>
