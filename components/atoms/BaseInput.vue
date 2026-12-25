<script setup lang="ts">
interface Props {
  placeholder?: string
  type?: 'text' | 'search' | 'email' | 'password' | 'tel'
  label?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  type: 'text',
  label: '',
})

const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :aria-label="label || placeholder"
    class="input"
  />
</template>

<style scoped>
.input { width: 100%; font-family: var(--font-main); font-size: 14px; padding: var(--space-2) var(--space-3); border: 1px solid var(--color-border); background: var(--color-bg); color: var(--color-text); outline: none; }
.input:focus { border-color: var(--color-primary); }
.input::placeholder { color: var(--color-muted); }
</style>
