<script setup lang="ts">
interface FooterLink {
  label: string
  to: string
}

interface Props {
  title: string
  links: FooterLink[]
}

defineProps<Props>()
</script>

<template>
  <div class="group">
    <h3 class="group__title">{{ title }}</h3>
    <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="group__link">
      {{ link.label }}
    </NuxtLink>
  </div>
</template>

<style scoped>
.group { display: flex; flex-direction: column; gap: var(--space-2); }
.group__title { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-1); }
.group__link { font-size: 13px; color: var(--color-muted); }
.group__link:hover { color: var(--color-primary); }
</style>
