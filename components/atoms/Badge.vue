<script setup lang="ts">
interface Props {
  count: number
}

const props = defineProps<Props>()

const text = computed(() => (props.count > 99 ? '99+' : String(props.count)))
</script>

<template>
  <span class="badge">{{ text }}</span>
</template>

<style scoped>
.badge { min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--color-primary); color: var(--color-bg); font-size: 10px; line-height: 16px; text-align: center; }
</style>
