<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data: categories } = await useCategories()
const category = computed(() => categories.value?.find((c) => c.slug === slug.value))

if (!category.value) {
  throw createError({ statusCode: 404, message: 'Kategori bulunamadı', fatal: true })
}

const { data, status, error, refresh, page, sort, setSort, setPage } = useProductListing(() => ({
  category: slug.value,
}))

useSeoMeta({
  title: () => `${category.value?.name ?? 'Kategori'} | Twist`,
  description: () => `Twist ${category.value?.name ?? ''} ürünlerini keşfedin.`,
  ogTitle: () => `${category.value?.name ?? 'Kategori'} | Twist`,
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: category?.name ?? '' }]" />
    <h1 class="page__title">{{ category?.name }}</h1>

    <ProductListing
      :products="data?.items ?? []"
      :loading="status === 'pending'"
      :failed="Boolean(error)"
      :total="data?.meta.total ?? 0"
      :total-pages="data?.meta.totalPages ?? 1"
      :sort="sort"
      :page="page"
      @update:sort="setSort"
      @update:page="setPage"
      @retry="refresh()"
    />
  </div>
</template>
