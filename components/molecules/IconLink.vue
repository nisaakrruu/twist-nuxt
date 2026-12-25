<script setup lang="ts">
interface Props {
  to: string
  icon: 'heart' | 'bag' | 'user'
  label: string
  count?: number
}

withDefaults(defineProps<Props>(), {
  count: 0,
})
</script>

<template>
  <NuxtLink :to="to" class="icon-link" :aria-label="label">
    <BaseIcon :name="icon" />
    <Badge v-if="count > 0" :count="count" class="icon-link__badge" />
  </NuxtLink>
</template>

<style scoped>
.icon-link { position: relative; display: inline-flex; color: var(--color-primary); }
.icon-link__badge { position: absolute; top: -6px; right: -8px; }
</style>
