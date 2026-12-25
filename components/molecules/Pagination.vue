<script setup lang="ts">
interface Props {
  totalPages: number
}

defineProps<Props>()

const page = defineModel<number>({ required: true })
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <BaseButton variant="outline" size="sm" :disabled="page <= 1" @click="page--">Önceki</BaseButton>
    <span>{{ page }} / {{ totalPages }}</span>
    <BaseButton variant="outline" size="sm" :disabled="page >= totalPages" @click="page++">
      Sonraki
    </BaseButton>
  </nav>
</template>

<style scoped>
.pagination { display: flex; gap: var(--space-3); align-items: center; justify-content: center; margin-top: var(--space-5); font-size: 14px; }
</style>
