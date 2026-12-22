<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'text'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="['btn', `btn--${variant}`, `btn--${size}`]"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  font-family: var(--font-main);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  border: 1px solid var(--color-primary);
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.8;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn--primary {
  background: var(--color-primary);
  color: var(--color-bg);
}

.btn--outline {
  background: transparent;
  color: var(--color-primary);
}

.btn--text {
  background: transparent;
  color: var(--color-primary);
  border-color: transparent;
  text-decoration: underline;
}

.btn--sm {
  padding: var(--space-1) var(--space-3);
  font-size: 12px;
}

.btn--md {
  padding: var(--space-2) var(--space-4);
  font-size: 14px;
}

.btn--lg {
  padding: var(--space-3) var(--space-5);
  font-size: 16px;
}
</style>