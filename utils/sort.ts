import type { ProductSort } from '~/types'

export const SORT_OPTIONS: { value: ProductSort | ''; label: string }[] = [
  { value: '', label: 'Önerilen' },
  { value: 'newest', label: 'En yeni' },
  { value: 'price-asc', label: 'Fiyat: düşükten yükseğe' },
  { value: 'price-desc', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'rating', label: 'En çok puanlanan' },
  { value: 'discount', label: 'İndirim oranı' },
]

export function isProductSort(value: string): value is ProductSort {
  return value !== '' && SORT_OPTIONS.some((o) => o.value === value)
}
