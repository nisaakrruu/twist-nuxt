<script setup lang="ts">
interface Props {
  label: string
  type?: 'text' | 'email' | 'password' | 'tel'
  error?: string
  autocomplete?: string
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  error: '',
  autocomplete: undefined,
  placeholder: '',
})

defineEmits<{ blur: [] }>()

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>
    <BaseInput
      :id="id"
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :invalid="Boolean(error)"
      @blur="$emit('blur')"
    />
    <p v-if="error" class="field__error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: var(--space-1); }
.field__label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; }
.field__error { font-size: 12px; color: var(--color-sale); }
</style>
