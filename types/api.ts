export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiPaginated<T> {
  success: true
  data: T[]
  meta: PaginationMeta
}

export interface ApiErrorBody {
  success: false
  error: {
    code: string
    message: string
  }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody

export type ProductSort = 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'discount'

export interface ProductQuery {
  q?: string
  category?: string
  brand?: string
  campaign?: string
  size?: string
  minPrice?: number
  maxPrice?: number
  sale?: boolean
  sort?: ProductSort
  page?: number
  limit?: number
}

export interface ProductFilters {
  sizes: string[]
  colors: { name: string; hex: string }[]
  priceRange: { min: number; max: number }
}
