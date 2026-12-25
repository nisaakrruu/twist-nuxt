import type { Product } from './catalog'

export interface User {
  uid: string
  email: string
  displayName: string
  phone?: string
}

// Firestore'daki users/{uid} belgesi
export interface UserProfile {
  displayName: string
  email: string
  phone: string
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

// Yeni adres eklerken id Firestore tarafından verilir
export type AddressInput = Omit<Address, 'id'>

export interface CartItem {
  product: Product
  size: string | null
  quantity: number
}
