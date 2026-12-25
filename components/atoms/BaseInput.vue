<script setup lang="ts">
interface Props {
  id?: string
  placeholder?: string
  type?: 'text' | 'search' | 'email' | 'password' | 'tel'
  label?: string
  autocomplete?: string
  invalid?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  placeholder: '',
  type: 'text',
  label: '',
  autocomplete: undefined,
  invalid: false,
})

defineEmits<{ blur: [] }>()

const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :aria-label="label || (id ? undefined : placeholder)"
    :aria-invalid="invalid || undefined"
    :autocomplete="autocomplete"
    :class="['input', { 'input--invalid': invalid }]"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.input { width: 100%; font-family: var(--font-main); font-size: 14px; padding: var(--space-2) var(--space-3); border: 1px solid var(--color-border); background: var(--color-bg); color: var(--color-text); outline: none; }
.input:focus { border-color: var(--color-primary); }
.input--invalid { border-color: var(--color-sale); }
.input::placeholder { color: var(--color-muted); }
</style>
