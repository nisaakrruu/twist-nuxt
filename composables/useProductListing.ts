import type { ProductQuery, ProductSort } from '~/types'

// Kategori ve arama sayfalarının ortak mantığı.
// Sayfa numarası ve sıralama adres çubuğunda (?page=2&sort=price-asc) tutulur,
// böylece sayfa yenilenince ya da link paylaşılınca aynı görünüm gelir.
export function useProductListing(base: MaybeRefOrGetter<ProductQuery>, limit = 12) {
  const route = useRoute()
  const router = useRouter()

  const page = computed(() => {
    const n = Number(route.query.page)
    return Number.isInteger(n) && n >= 1 ? n : 1
  })

  const sort = computed<ProductSort | ''>(() => {
    const value = route.query.sort
    return typeof value === 'string' && isProductSort(value) ? value : ''
  })

  const query = computed<ProductQuery>(() => ({
    ...toValue(base),
    page: page.value,
    limit,
    sort: sort.value || undefined,
  }))

  const result = useProducts(query)

  function setSort(value: string): void {
    router.push({ query: { ...route.query, sort: value || undefined, page: undefined } })
  }

  function setPage(value: number): void {
    router.push({ query: { ...route.query, page: value > 1 ? String(value) : undefined } })
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { ...result, page, sort, setSort, setPage }
}
