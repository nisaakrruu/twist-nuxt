<script setup lang="ts">
const emit = defineEmits<{ search: [text: string] }>()

const query = ref('')

function submit(): void {
  const text = query.value.trim()
  if (text) emit('search', text)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="submit">
    <BaseInput v-model="query" type="search" placeholder="Ürün ara..." />
    <BaseButton type="submit">Ara</BaseButton>
  </form>
</template>

<style scoped>
.search-bar { display: flex; gap: var(--space-2); width: 100%; max-width: 360px; }
</style>
