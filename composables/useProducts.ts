import type { ApiPaginated, Product, ProductQuery } from '~/types'

// Ürün listesini API'den çeker. Sorgu değişince otomatik yeniden istek atılır.
export function useProducts(query: MaybeRefOrGetter<ProductQuery> = {}) {
  const config = useRuntimeConfig()
  const params = computed(() => toValue(query))

  return useFetch('/products', {
    baseURL: config.public.apiBase,
    query: params,
    transform: (res: ApiPaginated<Product>) => ({ items: res.data, meta: res.meta }),
  })
}
