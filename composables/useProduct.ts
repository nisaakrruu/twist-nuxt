import type { ApiSuccess, Product } from '~/types'

// Tek ürünü id ile çeker. id değişirse otomatik yeniden istek atılır.
export function useProduct(id: MaybeRefOrGetter<number>) {
  const config = useRuntimeConfig()

  return useFetch(() => `/products/${toValue(id)}`, {
    baseURL: config.public.apiBase,
    transform: (res: ApiSuccess<Product>) => res.data,
  })
}
