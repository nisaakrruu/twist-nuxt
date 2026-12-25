<script setup lang="ts">
const route = useRoute()
const q = computed(() => String(route.query.q ?? '').trim())

const { data, status, error, refresh, page, sort, setSort, setPage } = useProductListing(() => ({
  q: q.value || undefined,
}))

useSeoMeta({
  title: () => (q.value ? `"${q.value}" arama sonuçları | Twist` : 'Arama | Twist'),
  robots: 'noindex',
})
</script>

<template>
  <div class="page">
    <h1 class="page__title">Arama sonuçları</h1>

    <p v-if="!q">Aramak için yukarıdaki kutuya bir şey yazın.</p>

    <template v-else>
      <p class="page__subtitle">"{{ q }}" için sonuçlar</p>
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
    </template>
  </div>
</template>
