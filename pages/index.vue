<script setup lang="ts">
useSeoMeta({
  title: 'Twist | Stil Giyim',
  description: 'Twist ürünlerini keşfedin. Yeni sezon, indirimler ve daha fazlası.',
  ogTitle: 'Twist | Stil Giyim',
  ogDescription: 'Twist ürünlerini keşfedin. Yeni sezon, indirimler ve daha fazlası.',
})

const page = ref(1)
const category = ref('')

const query = computed(() => ({
  page: page.value,
  limit: 8,
  category: category.value || undefined,
}))

const { data, status, error, refresh } = useProducts(query)
const { data: categories } = useCategories()

// Kategori değişince sayfa 1'e dönsün (iki değer aynı anda değişir, tek istek atılır)
function selectCategory(slug: string) {
  category.value = slug
  page.value = 1
}
</script>

<template>
  <section style="padding: 40px">
    <h1 style="margin-bottom: 16px">Yepyeni</h1>

    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px">
      <BaseChip :active="category === ''" @click="selectCategory('')">Tümü</BaseChip>
      <BaseChip
        v-for="c in categories ?? []"
        :key="c.slug"
        :active="category === c.slug"
        @click="selectCategory(c.slug)"
      >
        {{ c.name }}
      </BaseChip>
    </div>

    <div v-if="error">
      <p style="margin-bottom: 16px">Ürünler yüklenemedi.</p>
      <BaseButton @click="refresh()">Tekrar Dene</BaseButton>
    </div>

    <p v-else-if="status !== 'pending' && data?.items.length === 0">Bu kategoride ürün bulunamadı.</p>

    <template v-else>
      <ProductGrid :products="data?.items ?? []" :loading="status === 'pending'" />

      <div
        v-if="data"
        style="display: flex; gap: 16px; align-items: center; justify-content: center; margin-top: 32px"
      >
        <BaseButton variant="outline" size="sm" :disabled="page <= 1" @click="page--">Önceki</BaseButton>
        <span>{{ data.meta.page }} / {{ data.meta.totalPages }}</span>
        <BaseButton
          variant="outline"
          size="sm"
          :disabled="page >= data.meta.totalPages"
          @click="page++"
        >
          Sonraki
        </BaseButton>
      </div>
    </template>
  </section>
</template>
