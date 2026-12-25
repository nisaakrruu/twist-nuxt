import type { ApiSuccess, Category } from '~/types'

export function useCategories() {
  const config = useRuntimeConfig()

  return useFetch('/categories', {
    baseURL: config.public.apiBase,
    transform: (res: ApiSuccess<Category[]>) => res.data,
  })
}
