<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()

useSeoMeta({ title: 'Sepetim | Twist', robots: 'noindex' })

function checkout(): void {
  ui.showToast('Ödeme adımı bir sonraki aşamada eklenecek')
}
</script>

<template>
  <div class="page cart">
    <h1 class="page__title">Sepetim ({{ cart.totalCount }})</h1>

    <div v-if="!cart.loaded" class="cart__loading">
      <SkeletonBox height="120px" />
      <SkeletonBox height="120px" />
    </div>

    <div v-else-if="cart.items.length === 0" class="cart__empty">
      <p>Sepetiniz boş.</p>
      <NuxtLink to="/"><BaseButton>Alışverişe Başla</BaseButton></NuxtLink>
    </div>

    <template v-else>
      <CartItem
        v-for="item in cart.items"
        :key="`${item.product.id}-${item.size}`"
        :item="item"
        @update-quantity="cart.setQuantity(item.product.id, item.size, $event)"
        @remove="cart.removeItem(item.product.id, item.size)"
      />

      <div class="cart__summary">
        <div class="cart__total">
          <span>Toplam</span>
          <Price :value="cart.totalPrice" />
        </div>
        <BaseButton size="lg" @click="checkout">Ödemeye Geç</BaseButton>
        <BaseButton variant="text" size="sm" @click="cart.clear()">Sepeti Boşalt</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.cart { max-width: 800px; }
.cart__loading { display: flex; flex-direction: column; gap: var(--space-3); }
.cart__empty { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); }
.cart__summary { display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-3); margin-top: var(--space-4); }
.cart__total { display: flex; gap: var(--space-3); font-size: 18px; }
</style>
