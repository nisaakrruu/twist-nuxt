<script setup lang="ts">
interface Props {
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
})
</script>

<template>
  <button type="button" :class="['chip', { 'chip--active': active }]">
    <slot />
  </button>
</template>

<style scoped>
.chip { font-family: var(--font-main); font-size: 13px; padding: var(--space-1) var(--space-3); border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-bg); color: var(--color-text); cursor: pointer; }
.chip:hover { border-color: var(--color-primary); }
.chip--active { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-bg); }
</style>
