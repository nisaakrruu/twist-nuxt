import type { ApiSuccess, Product } from '~/types'

export function useSimilarProducts(id: MaybeRefOrGetter<number>) {
  const config = useRuntimeConfig()

  return useFetch(() => `/products/${toValue(id)}/similar`, {
    baseURL: config.public.apiBase,
    transform: (res: ApiSuccess<Product[]>) => res.data,
  })
}
