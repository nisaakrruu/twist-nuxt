import type { Product } from './catalog'

export interface User {
  uid: string
  email: string
  displayName: string
  phone?: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  zipCode: string
}

export interface CartItem {
  product: Product
  size: string | null
  quantity: number
}
