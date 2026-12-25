<script setup lang="ts">
interface Props {
  sizes: string[]
}

defineProps<Props>()

const model = defineModel<string | null>({ default: null })
</script>

<template>
  <div class="sizes" role="group" aria-label="Beden seçimi">
    <BaseChip v-for="s in sizes" :key="s" :active="model === s" @click="model = s">
      {{ s }}
    </BaseChip>
  </div>
</template>

<style scoped>
.sizes { display: flex; flex-wrap: wrap; gap: var(--space-2); }
</style>
