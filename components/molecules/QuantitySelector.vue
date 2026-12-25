<script setup lang="ts">
const model = defineModel<number>({ default: 1 })
</script>

<template>
  <div class="qty">
    <BaseButton variant="outline" size="sm" @click="model--">−</BaseButton>
    <span class="qty__value" aria-live="polite">{{ model }}</span>
    <BaseButton variant="outline" size="sm" @click="model++">+</BaseButton>
  </div>
</template>

<style scoped>
.qty { display: inline-flex; align-items: center; gap: var(--space-2); }
.qty__value { min-width: 24px; text-align: center; font-size: 14px; }
</style>
