import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const toastMessage = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined

  function showToast(message: string, duration = 2000): void {
    toastMessage.value = message
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      toastMessage.value = ''
    }, duration)
  }

  return { toastMessage, showToast }
})
