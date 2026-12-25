<script setup lang="ts">
interface Props {
  open: boolean
  title: string
}

const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLElement | null>(null)

// Pencere açıkken arka planın kaymasını engelle, açılınca odağı pencereye al
watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      await nextTick()
      dialog.value?.focus()
    }
  },
)

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="open" class="modal">
          <div class="modal__backdrop" @click="emit('close')"></div>
          <div
            ref="dialog"
            class="modal__dialog"
            role="dialog"
            aria-modal="true"
            :aria-label="title"
            tabindex="-1"
            @keydown.esc="emit('close')"
          >
            <header class="modal__header">
              <h2 class="modal__title">{{ title }}</h2>
              <button type="button" class="modal__close" aria-label="Kapat" @click="emit('close')">
                <BaseIcon name="close" :size="20" />
              </button>
            </header>
            <div class="modal__body">
              <slot />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.modal { position: fixed; inset: 0; z-index: 200; display: flex; align-items: center; justify-content: center; padding: var(--space-3); }
.modal__backdrop { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.5); }
.modal__dialog { position: relative; width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto; background: var(--color-bg); outline: none; }
.modal__header { display: flex; align-items: center; justify-content: space-between; padding: var(--space-3) var(--space-4); border-bottom: 1px solid var(--color-border); }
.modal__title { font-size: 16px; text-transform: uppercase; letter-spacing: 0.08em; }
.modal__close { background: none; border: none; cursor: pointer; color: var(--color-primary); display: inline-flex; }
.modal__body { padding: var(--space-4); }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
