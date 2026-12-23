export interface Category {
  id: number
  slug: string
  name: string
  productCount: number
}

export interface Brand {
  id: number
  slug: string
  name: string
  description: string
}

export interface Campaign {
  id: number
  slug: string
  title: string
  subtitle: string
  description: string
  color: string
}

export interface Banner {
  id: number
  title: string
  subtitle: string
  color: string
  link: string
  placement: 'hero' | 'trend'
}

export interface Product {
  id: number
  slug: string
  name: string
  description: string
  categorySlug: string
  brandSlug: string
  price: number
  oldPrice: number | null
  color: string
  colorName: string
  gallery: string[]
  sizes: string[]
  rating: number
  reviewCount: number
  isNew: boolean
  campaignSlugs: string[]
}
