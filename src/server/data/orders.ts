import type { Order } from '@/types/order'

/** Sample orders for order history (mock data) */
export const sampleOrders: Order[] = [
  {
    id: 'ord_1',
    orderNumber: 'BFB-2024-001',
    status: 'delivered',
    items: [
      { name: 'Rose Garden Bouquet', quantity: 1, unitPrice: 292.50, total: 292.50 },
      { name: 'Eucalyptus Bundle', quantity: 2, unitPrice: 54.00, total: 108.00 },
    ],
    subtotal: 400.50,
    deliveryFee: 0,
    total: 400.50,
    deliveryType: 'standard',
    deliveryDate: '2024-02-10',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Sarah Johnson',
      street: '123 Flower Lane',
      apt: 'Apt 4B',
      city: 'Portland',
      state: 'OR',
      zip: '97201',
      phone: '(503) 555-0123',
      instructions: 'Leave at door',
    },
    customerEmail: 'beky@flowers.com',
    customerName: 'Beky',
    createdAt: '2024-02-08T10:30:00Z',
  },
  {
    id: 'ord_2',
    orderNumber: 'BFB-2024-002',
    status: 'preparing',
    items: [
      { name: 'Custom Spring Bouquet', quantity: 1, unitPrice: 382.50, total: 382.50 },
    ],
    subtotal: 382.50,
    deliveryFee: 44.96,
    total: 427.46,
    deliveryType: 'express',
    deliveryDate: '2024-02-15',
    timeSlot: 'morning',
    address: {
      recipientName: 'Mom',
      street: '456 Garden Street',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97205',
      phone: '(503) 555-0456',
      instructions: '',
    },
    customerEmail: 'beky@flowers.com',
    customerName: 'Beky',
    createdAt: '2024-02-13T14:15:00Z',
  },
  {
    id: 'ord_3',
    orderNumber: 'BFB-2024-003',
    status: 'confirmed',
    items: [
      { name: 'Sunflower Arrangement', quantity: 1, unitPrice: 247.50, total: 247.50 },
      { name: 'Birthday Card', quantity: 1, unitPrice: 22.50, total: 22.50 },
    ],
    subtotal: 270.00,
    deliveryFee: 67.46,
    total: 337.46,
    deliveryType: 'same-day',
    deliveryDate: '2024-02-14',
    timeSlot: 'evening',
    address: {
      recipientName: 'David Chen',
      street: '789 Oak Avenue',
      apt: 'Suite 100',
      city: 'Portland',
      state: 'OR',
      zip: '97210',
      phone: '(503) 555-0789',
      instructions: 'Reception desk',
    },
    customerEmail: 'beky@flowers.com',
    customerName: 'Beky',
    createdAt: '2024-02-14T08:00:00Z',
  },
]

/** Get orders by customer email */
export function getOrdersByEmail(email: string): Order[] {
  return sampleOrders.filter((order) => order.customerEmail === email)
}

/** Get order by ID */
export function getOrderById(id: string): Order | undefined {
  return sampleOrders.find((order) => order.id === id)
}

/** Status display configuration */
export const orderStatusConfig: Record<Order['status'], { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  preparing: { label: 'Preparing', color: 'bg-purple-100 text-purple-800' },
  'out-for-delivery': { label: 'Out for Delivery', color: 'bg-orange-100 text-orange-800' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
}
