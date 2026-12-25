<script setup lang="ts">
interface Props {
  images: string[]
  alt: string
}

const props = defineProps<Props>()

const selected = ref(0)
watch(
  () => props.images,
  () => {
    selected.value = 0
  },
)

const current = computed(() => props.images[selected.value] ?? props.images[0] ?? '#eeeeee')
</script>

<template>
  <div class="gallery">
    <div class="gallery__main" :style="{ background: current }" role="img" :aria-label="alt"></div>
    <div class="gallery__thumbs">
      <button
        v-for="(img, i) in images"
        :key="`${img}-${i}`"
        type="button"
        :class="['gallery__thumb', { 'gallery__thumb--active': i === selected }]"
        :style="{ background: img }"
        :aria-label="`${alt} görsel ${i + 1}`"
        @click="selected = i"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.gallery { display: flex; flex-direction: column; gap: var(--space-3); }
.gallery__main { aspect-ratio: 3 / 4; }
.gallery__thumbs { display: flex; gap: var(--space-2); }
.gallery__thumb { width: 64px; aspect-ratio: 3 / 4; border: 1px solid transparent; cursor: pointer; }
.gallery__thumb--active { border-color: var(--color-primary); }
</style>
