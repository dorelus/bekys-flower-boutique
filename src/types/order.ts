import type { DeliveryAddress } from './delivery'

/** Order status options */
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled'

/** Individual order item */
export type OrderItem = {
  name: string
  quantity: number
  unitPrice: number
  total: number
}

/** Full order record */
export type Order = {
  id: string
  orderNumber: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  deliveryType: string
  deliveryDate: string
  timeSlot: string
  address: DeliveryAddress
  customerEmail: string
  customerName: string
  createdAt: string
}
