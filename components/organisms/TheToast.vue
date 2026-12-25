<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <Transition name="toast">
    <div v-if="ui.toastMessage" class="toast" role="status">
      {{ ui.toastMessage }}
    </div>
  </Transition>
</template>

<style scoped>
.toast { position: fixed; bottom: var(--space-4); left: 50%; transform: translateX(-50%); z-index: 100; padding: var(--space-3) var(--space-4); background: var(--color-primary); color: var(--color-bg); font-size: 14px; }
.toast-enter-active, .toast-leave-active { transition: opacity 0.25s, transform 0.25s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 10px); }
</style>
