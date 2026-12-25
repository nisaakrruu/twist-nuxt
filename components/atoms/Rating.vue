<script setup lang="ts">
interface Props {
  value: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  max: 5,
})

const filled = computed(() => Math.round(props.value))
</script>

<template>
  <span class="rating" role="img" :aria-label="`${value} / ${max} puan`">
    <span
      v-for="n in max"
      :key="n"
      :class="['rating__star', { 'rating__star--on': n <= filled }]"
      aria-hidden="true"
    >
      ★
    </span>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; gap: 2px; font-size: 16px; }
.rating__star { color: var(--color-border); }
.rating__star--on { color: var(--color-primary); }
</style>
