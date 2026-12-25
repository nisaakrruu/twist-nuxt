<script setup lang="ts">
const route = useRoute()
const id = computed(() => Number(route.params.id))

if (!Number.isInteger(id.value)) {
  throw createError({ statusCode: 404, message: 'Ürün bulunamadı', fatal: true })
}

const { data: product, error } = await useProduct(id)
const { data: categories } = await useCategories()
const { data: similar } = useSimilarProducts(id)

if (error.value) {
  const notFound = error.value.statusCode === 404
  throw createError({
    statusCode: notFound ? 404 : 500,
    message: notFound ? 'Ürün bulunamadı' : 'Ürün yüklenemedi',
    fatal: true,
  })
}

const cart = useCartStore()
const ui = useUiStore()

const categoryName = computed(
  () => categories.value?.find((c) => c.slug === product.value?.categorySlug)?.name ?? '',
)

const breadcrumb = computed(() => [
  { label: 'Ana Sayfa', to: '/' },
  { label: categoryName.value, to: `/category/${product.value?.categorySlug ?? ''}` },
  { label: product.value?.name ?? '' },
])

// Tek bedenli ürünlerde (çanta gibi) beden kendiliğinden seçilir
function defaultSize(): string | null {
  const sizes = product.value?.sizes ?? []
  return sizes.length === 1 ? (sizes[0] ?? null) : null
}

const selectedSize = ref<string | null>(defaultSize())
watch(
  () => product.value?.id,
  () => {
    selectedSize.value = defaultSize()
  },
)

function addToCart(): void {
  if (!product.value) return
  if (!selectedSize.value) {
    ui.showToast('Lütfen bir beden seçin')
    return
  }
  cart.addItem(product.value, selectedSize.value)
  ui.showToast('Ürün sepete eklendi ✓')
}

useSeoMeta({
  title: () => (product.value ? `${product.value.name} | Twist` : 'Twist'),
  description: () => product.value?.description ?? '',
  ogTitle: () => product.value?.name ?? 'Twist',
  ogDescription: () => product.value?.description ?? '',
})
</script>

<template>
  <main v-if="product" class="detail">
    <Breadcrumb :items="breadcrumb" class="detail__crumbs" />

    <ProductGallery :images="product.gallery" :alt="product.name" />

    <section class="detail__info">
      <p class="detail__category">{{ categoryName }}</p>
      <h1>{{ product.name }}</h1>

      <div class="detail__rating">
        <Rating :value="product.rating" />
        <span>{{ product.rating }} ({{ product.reviewCount }} değerlendirme)</span>
      </div>

      <Price :value="product.price" :old-value="product.oldPrice" />

      <p class="detail__color">Renk: {{ product.colorName }}</p>

      <div>
        <p class="detail__label">Beden</p>
        <SizeSelector v-model="selectedSize" :sizes="product.sizes" />
      </div>

      <BaseButton size="lg" @click="addToCart">Sepete Ekle</BaseButton>

      <p class="detail__description">{{ product.description }}</p>
    </section>

    <section v-if="similar && similar.length" class="detail__similar">
      <h2>Benzer Ürünler</h2>
      <ProductGrid :products="similar" />
    </section>
  </main>
</template>

<style scoped>
.detail { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4) var(--space-5); max-width: 1100px; margin: 0 auto; padding: var(--space-5); }
.detail__crumbs { grid-column: 1 / -1; }
.detail__info { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-3); }
.detail__category { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-muted); }
.detail__rating { display: flex; align-items: center; gap: var(--space-2); font-size: 13px; color: var(--color-muted); }
.detail__color { font-size: 14px; }
.detail__label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-2); }
.detail__description { font-size: 14px; line-height: 1.6; color: var(--color-muted); }
.detail__similar { grid-column: 1 / -1; display: flex; flex-direction: column; gap: var(--space-3); margin-top: var(--space-4); }
.detail__similar h2 { font-size: 20px; letter-spacing: 0.15em; text-transform: uppercase; }
@media (max-width: 700px) {
  .detail { grid-template-columns: 1fr; padding: var(--space-3); }
}
</style>
