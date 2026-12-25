import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem, Product } from '~/types'

const STORAGE_KEY = 'twist-cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  // Tarayıcı belleğinden okuma bitti mi? (sepet sayfası bunu bekler)
  const loaded = ref(false)

  const totalCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const totalPrice = computed(() =>
    items.value.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  )

  // Aynı ürünün farklı bedenleri ayrı satırdır
  function find(productId: number, size: string | null): CartItem | undefined {
    return items.value.find((i) => i.product.id === productId && i.size === size)
  }

  function addItem(product: Product, size: string | null): void {
    const existing = find(product.id, size)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ product, size, quantity: 1 })
    }
  }

  function removeItem(productId: number, size: string | null): void {
    items.value = items.value.filter((i) => !(i.product.id === productId && i.size === size))
  }

  function setQuantity(productId: number, size: string | null, quantity: number): void {
    const item = find(productId, size)
    if (!item) return
    if (quantity < 1) {
      removeItem(productId, size)
    } else {
      item.quantity = quantity
    }
  }

  function clear(): void {
    items.value = []
  }

  // Tarayıcı belleğinden oku / yaz (sadece istemci tarafında çağrılır)
  function load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) items.value = parsed as CartItem[]
      }
    } catch {
      items.value = []
    } finally {
      loaded.value = true
    }
  }

  function save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  return { items, loaded, totalCount, totalPrice, addItem, removeItem, setQuantity, clear, load, save }
})
