export type OrderStatus = 'preparing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: number
  name: string
  size: string | null
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  addressId: string
}

export interface Review {
  id: string
  productId: number
  userId: string
  rating: number
  comment: string
  createdAt: string
}
