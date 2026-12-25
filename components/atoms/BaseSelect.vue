<script setup lang="ts">
interface Option {
  value: string
  label: string
}

interface Props {
  options: Option[]
  label: string
}

defineProps<Props>()

const model = defineModel<string>({ default: '' })
</script>

<template>
  <label class="select">
    <span class="select__label">{{ label }}</span>
    <select v-model="model" class="select__control">
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
  </label>
</template>

<style scoped>
.select { display: inline-flex; align-items: center; gap: var(--space-2); font-size: 13px; }
.select__label { color: var(--color-muted); }
.select__control { font-family: var(--font-main); font-size: 13px; padding: var(--space-1) var(--space-2); border: 1px solid var(--color-border); background: var(--color-bg); color: var(--color-text); }
</style>
