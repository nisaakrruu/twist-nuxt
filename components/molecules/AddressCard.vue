<script setup lang="ts">
import type { Address } from '~/types'

interface Props {
  address: Address
}

defineProps<Props>()

defineEmits<{
  edit: []
  remove: []
}>()
</script>

<template>
  <article class="address">
    <h3 class="address__title">{{ address.title }}</h3>
    <p>{{ address.fullName }}</p>
    <p>{{ address.line }}</p>
    <p>{{ address.district }} / {{ address.city }} {{ address.zipCode }}</p>
    <p class="address__phone">{{ address.phone }}</p>

    <div class="address__actions">
      <BaseButton variant="outline" size="sm" @click="$emit('edit')">Düzenle</BaseButton>
      <BaseButton variant="text" size="sm" @click="$emit('remove')">Sil</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.address { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-3); border: 1px solid var(--color-border); font-size: 14px; }
.address__title { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-1); }
.address__phone { color: var(--color-muted); }
.address__actions { display: flex; gap: var(--space-2); margin-top: var(--space-2); }
</style>
