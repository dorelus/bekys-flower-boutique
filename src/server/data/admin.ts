import type { Order, OrderStatus } from '@/types/order'
import { flowers } from './flowers'

/**
 * Extended Order type for admin with additional fields
 */
export type AdminOrder = Order & {
  phone: string
  noteText?: string
  noteType?: 'typed' | 'handwritten'
  packagingType?: string
  bouquetDetails?: {
    type: 'preset' | 'custom'
    presetName?: string
    flowers?: Array<{
      name: string
      color: string
      quantity: number
    }>
  }
  statusHistory: Array<{
    status: OrderStatus
    timestamp: string
    note?: string
  }>
  paymentStatus: 'pending' | 'paid' | 'refunded'
}

/**
 * Sample admin orders with expanded data for admin dashboard
 */
export const adminOrders: AdminOrder[] = [
  {
    id: 'ord_1',
    orderNumber: 'BFB-2024-001',
    status: 'delivered',
    items: [
      { name: 'Classic Romance', quantity: 1, unitPrice: 243.0, total: 243.0 },
    ],
    subtotal: 243.0,
    deliveryFee: 0,
    total: 243.0,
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
    customerEmail: 'sarah@example.com',
    customerName: 'Sarah Johnson',
    phone: '(503) 555-0123',
    createdAt: '2024-02-08T10:30:00Z',
    noteText: 'Happy Anniversary! Love you always.',
    noteType: 'typed',
    packagingType: 'standard',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Classic Romance',
      flowers: [{ name: 'Roses', color: 'Red', quantity: 12 }],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-08T10:30:00Z' },
      { status: 'confirmed', timestamp: '2024-02-08T10:35:00Z' },
      { status: 'preparing', timestamp: '2024-02-09T08:00:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-10T09:30:00Z' },
      { status: 'delivered', timestamp: '2024-02-10T14:15:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_2',
    orderNumber: 'BFB-2024-002',
    status: 'preparing',
    items: [
      { name: 'Custom Spring Bouquet', quantity: 1, unitPrice: 382.5, total: 382.5 },
    ],
    subtotal: 382.5,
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
    customerEmail: 'mike@example.com',
    customerName: 'Mike Thompson',
    phone: '(503) 555-0456',
    createdAt: '2024-02-13T14:15:00Z',
    noteText: 'Happy Birthday Mom! With love from your son.',
    noteType: 'handwritten',
    packagingType: 'premium',
    bouquetDetails: {
      type: 'custom',
      flowers: [
        { name: 'Tulips', color: 'Pink', quantity: 8 },
        { name: 'Peonies', color: 'White', quantity: 4 },
        { name: 'Daisies', color: 'Yellow', quantity: 6 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-13T14:15:00Z' },
      { status: 'confirmed', timestamp: '2024-02-13T14:30:00Z' },
      { status: 'preparing', timestamp: '2024-02-14T07:00:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_3',
    orderNumber: 'BFB-2024-003',
    status: 'confirmed',
    items: [
      { name: 'Elegant Orchid', quantity: 1, unitPrice: 342.0, total: 342.0 },
    ],
    subtotal: 342.0,
    deliveryFee: 67.46,
    total: 409.46,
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
    customerEmail: 'emma@example.com',
    customerName: 'Emma Wilson',
    phone: '(503) 555-0789',
    createdAt: '2024-02-14T08:00:00Z',
    packagingType: 'luxury',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Elegant Orchid',
      flowers: [
        { name: 'Orchids', color: 'White', quantity: 8 },
        { name: 'Lilies', color: 'White', quantity: 4 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-14T08:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-14T08:15:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_4',
    orderNumber: 'BFB-2024-004',
    status: 'pending',
    items: [
      { name: 'Spring Garden', quantity: 2, unitPrice: 191.25, total: 382.5 },
    ],
    subtotal: 382.5,
    deliveryFee: 0,
    total: 382.5,
    deliveryType: 'standard',
    deliveryDate: '2024-02-16',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Jennifer Adams',
      street: '321 Maple Drive',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97215',
      phone: '(503) 555-0321',
      instructions: 'Ring doorbell twice',
    },
    customerEmail: 'john@example.com',
    customerName: 'John Adams',
    phone: '(503) 555-0321',
    createdAt: '2024-02-14T09:30:00Z',
    noteText: 'Thank you for being an amazing neighbor!',
    noteType: 'typed',
    packagingType: 'eco-friendly',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Spring Garden',
      flowers: [
        { name: 'Tulips', color: 'Pink', quantity: 6 },
        { name: 'Daisies', color: 'White', quantity: 4 },
        { name: 'Sunflowers', color: 'Yellow', quantity: 3 },
      ],
    },
    statusHistory: [{ status: 'pending', timestamp: '2024-02-14T09:30:00Z' }],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_5',
    orderNumber: 'BFB-2024-005',
    status: 'out-for-delivery',
    items: [
      { name: 'Classic Romance', quantity: 1, unitPrice: 243.0, total: 243.0 },
      { name: 'Gift Card', quantity: 1, unitPrice: 22.5, total: 22.5 },
    ],
    subtotal: 265.5,
    deliveryFee: 44.96,
    total: 310.46,
    deliveryType: 'express',
    deliveryDate: '2024-02-14',
    timeSlot: 'morning',
    address: {
      recipientName: 'Lisa Brown',
      street: '555 Cedar Lane',
      apt: 'Unit 12',
      city: 'Portland',
      state: 'OR',
      zip: '97220',
      phone: '(503) 555-0555',
      instructions: '',
    },
    customerEmail: 'robert@example.com',
    customerName: 'Robert Brown',
    phone: '(503) 555-0555',
    createdAt: '2024-02-12T16:00:00Z',
    noteText: "Happy Valentine's Day, my love!",
    noteType: 'handwritten',
    packagingType: 'premium',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Classic Romance',
      flowers: [{ name: 'Roses', color: 'Red', quantity: 12 }],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-12T16:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-12T16:30:00Z' },
      { status: 'preparing', timestamp: '2024-02-13T07:00:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-14T08:00:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_6',
    orderNumber: 'BFB-2024-006',
    status: 'cancelled',
    items: [
      { name: 'Custom Bouquet', quantity: 1, unitPrice: 292.5, total: 292.5 },
    ],
    subtotal: 292.5,
    deliveryFee: 0,
    total: 292.5,
    deliveryType: 'standard',
    deliveryDate: '2024-02-12',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Tom Wilson',
      street: '888 Pine Street',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97225',
      phone: '(503) 555-0888',
      instructions: '',
    },
    customerEmail: 'nancy@example.com',
    customerName: 'Nancy Wilson',
    phone: '(503) 555-0888',
    createdAt: '2024-02-10T11:00:00Z',
    bouquetDetails: {
      type: 'custom',
      flowers: [
        { name: 'Sunflowers', color: 'Yellow', quantity: 5 },
        { name: 'Roses', color: 'Orange', quantity: 7 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-10T11:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-10T11:30:00Z' },
      {
        status: 'cancelled',
        timestamp: '2024-02-11T09:00:00Z',
        note: 'Customer requested cancellation',
      },
    ],
    paymentStatus: 'refunded',
  },
  {
    id: 'ord_7',
    orderNumber: 'BFB-2024-007',
    status: 'delivered',
    items: [
      { name: 'Spring Garden', quantity: 1, unitPrice: 191.25, total: 191.25 },
    ],
    subtotal: 191.25,
    deliveryFee: 0,
    total: 191.25,
    deliveryType: 'standard',
    deliveryDate: '2024-02-09',
    timeSlot: 'morning',
    address: {
      recipientName: 'Karen Lee',
      street: '222 Birch Road',
      apt: 'Apt 5A',
      city: 'Portland',
      state: 'OR',
      zip: '97230',
      phone: '(503) 555-0222',
      instructions: 'Leave with doorman',
    },
    customerEmail: 'steve@example.com',
    customerName: 'Steve Lee',
    phone: '(503) 555-0222',
    createdAt: '2024-02-07T13:00:00Z',
    noteText: 'Get well soon!',
    noteType: 'typed',
    packagingType: 'standard',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Spring Garden',
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-07T13:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-07T13:30:00Z' },
      { status: 'preparing', timestamp: '2024-02-08T08:00:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-09T09:00:00Z' },
      { status: 'delivered', timestamp: '2024-02-09T11:30:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_8',
    orderNumber: 'BFB-2024-008',
    status: 'pending',
    items: [
      { name: 'Elegant Orchid', quantity: 1, unitPrice: 342.0, total: 342.0 },
      { name: 'Premium Wrapping', quantity: 1, unitPrice: 36.0, total: 36.0 },
    ],
    subtotal: 378.0,
    deliveryFee: 67.46,
    total: 445.46,
    deliveryType: 'same-day',
    deliveryDate: '2024-02-14',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Grace Kim',
      street: '777 Willow Way',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97235',
      phone: '(503) 555-0777',
      instructions: 'Call when arriving',
    },
    customerEmail: 'daniel@example.com',
    customerName: 'Daniel Kim',
    phone: '(503) 555-0777',
    createdAt: '2024-02-14T10:00:00Z',
    noteText: 'Congratulations on your promotion!',
    noteType: 'typed',
    packagingType: 'luxury',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Elegant Orchid',
    },
    statusHistory: [{ status: 'pending', timestamp: '2024-02-14T10:00:00Z' }],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_9',
    orderNumber: 'BFB-2024-009',
    status: 'confirmed',
    items: [
      { name: 'Custom Anniversary Bouquet', quantity: 1, unitPrice: 540.0, total: 540.0 },
    ],
    subtotal: 540.0,
    deliveryFee: 0,
    total: 540.0,
    deliveryType: 'standard',
    deliveryDate: '2024-02-17',
    timeSlot: 'morning',
    address: {
      recipientName: 'Maria Garcia',
      street: '999 Elm Avenue',
      apt: 'Suite 200',
      city: 'Portland',
      state: 'OR',
      zip: '97240',
      phone: '(503) 555-0999',
      instructions: 'Office building - check in at front desk',
    },
    customerEmail: 'carlos@example.com',
    customerName: 'Carlos Garcia',
    phone: '(503) 555-0999',
    createdAt: '2024-02-13T15:00:00Z',
    noteText: '25 years together! I love you more every day.',
    noteType: 'handwritten',
    packagingType: 'luxury',
    bouquetDetails: {
      type: 'custom',
      flowers: [
        { name: 'Roses', color: 'Red', quantity: 12 },
        { name: 'Roses', color: 'White', quantity: 13 },
        { name: 'Lilies', color: 'Pink', quantity: 5 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-13T15:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-13T15:30:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_10',
    orderNumber: 'BFB-2024-010',
    status: 'delivered',
    items: [
      { name: 'Classic Romance', quantity: 1, unitPrice: 243.0, total: 243.0 },
    ],
    subtotal: 243.0,
    deliveryFee: 44.96,
    total: 287.96,
    deliveryType: 'express',
    deliveryDate: '2024-02-08',
    timeSlot: 'evening',
    address: {
      recipientName: 'Ashley Turner',
      street: '444 Oak Lane',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97245',
      phone: '(503) 555-0444',
      instructions: '',
    },
    customerEmail: 'james@example.com',
    customerName: 'James Turner',
    phone: '(503) 555-0444',
    createdAt: '2024-02-07T18:00:00Z',
    noteText: 'Just because I love you.',
    noteType: 'typed',
    packagingType: 'premium',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Classic Romance',
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-07T18:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-07T18:15:00Z' },
      { status: 'preparing', timestamp: '2024-02-08T07:00:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-08T15:00:00Z' },
      { status: 'delivered', timestamp: '2024-02-08T18:30:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_11',
    orderNumber: 'BFB-2024-011',
    status: 'preparing',
    items: [
      { name: 'Custom Sympathy Arrangement', quantity: 1, unitPrice: 427.5, total: 427.5 },
    ],
    subtotal: 427.5,
    deliveryFee: 0,
    total: 427.5,
    deliveryType: 'standard',
    deliveryDate: '2024-02-15',
    timeSlot: 'morning',
    address: {
      recipientName: 'Thompson Family',
      street: '111 Memorial Drive',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97250',
      phone: '(503) 555-0111',
      instructions: 'Funeral home - deliver to chapel entrance',
    },
    customerEmail: 'amy@example.com',
    customerName: 'Amy Roberts',
    phone: '(503) 555-0111',
    createdAt: '2024-02-13T09:00:00Z',
    noteText: 'With deepest sympathy. The Roberts Family',
    noteType: 'typed',
    packagingType: 'standard',
    bouquetDetails: {
      type: 'custom',
      flowers: [
        { name: 'Lilies', color: 'White', quantity: 12 },
        { name: 'Roses', color: 'White', quantity: 8 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-13T09:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-13T09:15:00Z' },
      { status: 'preparing', timestamp: '2024-02-14T06:00:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_12',
    orderNumber: 'BFB-2024-012',
    status: 'pending',
    items: [
      { name: 'Spring Garden', quantity: 3, unitPrice: 191.25, total: 573.75 },
    ],
    subtotal: 573.75,
    deliveryFee: 0,
    total: 573.75,
    deliveryType: 'standard',
    deliveryDate: '2024-02-18',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Portland Community Center',
      street: '500 Community Way',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97255',
      phone: '(503) 555-0500',
      instructions: 'Event hall - setup for charity event',
    },
    customerEmail: 'events@portland.org',
    customerName: 'Portland Community Events',
    phone: '(503) 555-0500',
    createdAt: '2024-02-14T11:00:00Z',
    packagingType: 'eco-friendly',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Spring Garden',
    },
    statusHistory: [{ status: 'pending', timestamp: '2024-02-14T11:00:00Z' }],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_13',
    orderNumber: 'BFB-2024-013',
    status: 'out-for-delivery',
    items: [
      { name: 'Custom Birthday Bouquet', quantity: 1, unitPrice: 337.5, total: 337.5 },
      { name: 'Balloon Add-on', quantity: 1, unitPrice: 45.0, total: 45.0 },
    ],
    subtotal: 382.5,
    deliveryFee: 67.46,
    total: 449.96,
    deliveryType: 'same-day',
    deliveryDate: '2024-02-14',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Sophie Martinez',
      street: '333 Birthday Blvd',
      apt: 'Apt 7C',
      city: 'Portland',
      state: 'OR',
      zip: '97260',
      phone: '(503) 555-0333',
      instructions: 'Surprise! Please text when 5 min away',
    },
    customerEmail: 'miguel@example.com',
    customerName: 'Miguel Martinez',
    phone: '(503) 555-0333',
    createdAt: '2024-02-14T07:30:00Z',
    noteText: 'Happy 30th Birthday Sophie! 🎉',
    noteType: 'typed',
    packagingType: 'premium',
    bouquetDetails: {
      type: 'custom',
      flowers: [
        { name: 'Peonies', color: 'Pink', quantity: 8 },
        { name: 'Tulips', color: 'Purple', quantity: 6 },
        { name: 'Daisies', color: 'White', quantity: 4 },
      ],
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-14T07:30:00Z' },
      { status: 'confirmed', timestamp: '2024-02-14T07:45:00Z' },
      { status: 'preparing', timestamp: '2024-02-14T08:30:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-14T12:00:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_14',
    orderNumber: 'BFB-2024-014',
    status: 'delivered',
    items: [
      { name: 'Elegant Orchid', quantity: 2, unitPrice: 342.0, total: 684.0 },
    ],
    subtotal: 684.0,
    deliveryFee: 0,
    total: 684.0,
    deliveryType: 'standard',
    deliveryDate: '2024-02-06',
    timeSlot: 'morning',
    address: {
      recipientName: 'Corporate Office',
      street: '1000 Business Park',
      apt: 'Floor 15',
      city: 'Portland',
      state: 'OR',
      zip: '97265',
      phone: '(503) 555-1000',
      instructions: 'Deliver to reception',
    },
    customerEmail: 'procurement@bigcorp.com',
    customerName: 'BigCorp Procurement',
    phone: '(503) 555-1000',
    createdAt: '2024-02-04T10:00:00Z',
    packagingType: 'luxury',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Elegant Orchid',
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-04T10:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-04T10:30:00Z' },
      { status: 'preparing', timestamp: '2024-02-05T07:00:00Z' },
      { status: 'out-for-delivery', timestamp: '2024-02-06T08:00:00Z' },
      { status: 'delivered', timestamp: '2024-02-06T10:00:00Z' },
    ],
    paymentStatus: 'paid',
  },
  {
    id: 'ord_15',
    orderNumber: 'BFB-2024-015',
    status: 'cancelled',
    items: [
      { name: 'Spring Garden', quantity: 1, unitPrice: 191.25, total: 191.25 },
    ],
    subtotal: 191.25,
    deliveryFee: 44.96,
    total: 236.21,
    deliveryType: 'express',
    deliveryDate: '2024-02-11',
    timeSlot: 'afternoon',
    address: {
      recipientName: 'Kelly White',
      street: '666 Sunset Drive',
      apt: '',
      city: 'Portland',
      state: 'OR',
      zip: '97270',
      phone: '(503) 555-0666',
      instructions: '',
    },
    customerEmail: 'brian@example.com',
    customerName: 'Brian White',
    phone: '(503) 555-0666',
    createdAt: '2024-02-10T14:00:00Z',
    packagingType: 'standard',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Spring Garden',
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-10T14:00:00Z' },
      {
        status: 'cancelled',
        timestamp: '2024-02-10T15:00:00Z',
        note: 'Payment declined',
      },
    ],
    paymentStatus: 'pending',
  },
  {
    id: 'ord_16',
    orderNumber: 'BFB-2024-016',
    status: 'confirmed',
    items: [
      { name: 'Classic Romance', quantity: 1, unitPrice: 243.0, total: 243.0 },
    ],
    subtotal: 243.0,
    deliveryFee: 0,
    total: 243.0,
    deliveryType: 'standard',
    deliveryDate: '2024-02-16',
    timeSlot: 'evening',
    address: {
      recipientName: 'Rachel Green',
      street: '123 Central Park',
      apt: 'Apt 20',
      city: 'Portland',
      state: 'OR',
      zip: '97275',
      phone: '(503) 555-0123',
      instructions: 'Leave with doorman if not home',
    },
    customerEmail: 'ross@example.com',
    customerName: 'Ross Green',
    phone: '(503) 555-0123',
    createdAt: '2024-02-14T12:00:00Z',
    noteText: 'I love you. Will you marry me?',
    noteType: 'handwritten',
    packagingType: 'luxury',
    bouquetDetails: {
      type: 'preset',
      presetName: 'Classic Romance',
    },
    statusHistory: [
      { status: 'pending', timestamp: '2024-02-14T12:00:00Z' },
      { status: 'confirmed', timestamp: '2024-02-14T12:30:00Z' },
    ],
    paymentStatus: 'paid',
  },
]

/**
 * Get all admin orders
 */
export function getAllAdminOrders(): AdminOrder[] {
  return adminOrders
}

/**
 * Get order by ID (admin version with full details)
 */
export function getAdminOrderById(id: string): AdminOrder | undefined {
  return adminOrders.find((order) => order.id === id)
}

/**
 * Filter orders by status
 */
export function filterOrdersByStatus(status: OrderStatus | 'all'): AdminOrder[] {
  if (status === 'all') return adminOrders
  return adminOrders.filter((order) => order.status === status)
}

/**
 * Filter orders by date range
 */
export function filterOrdersByDateRange(
  range: 'today' | 'this-week' | 'this-month' | 'all'
): AdminOrder[] {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  switch (range) {
    case 'today': {
      return adminOrders.filter((order) => {
        const orderDate = new Date(order.createdAt)
        return orderDate >= today
      })
    }
    case 'this-week': {
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay())
      return adminOrders.filter((order) => {
        const orderDate = new Date(order.createdAt)
        return orderDate >= weekStart
      })
    }
    case 'this-month': {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      return adminOrders.filter((order) => {
        const orderDate = new Date(order.createdAt)
        return orderDate >= monthStart
      })
    }
    default:
      return adminOrders
  }
}

/**
 * Search orders by order number or customer email
 */
export function searchOrders(query: string): AdminOrder[] {
  const lowerQuery = query.toLowerCase()
  return adminOrders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(lowerQuery) ||
      order.customerEmail.toLowerCase().includes(lowerQuery) ||
      order.customerName.toLowerCase().includes(lowerQuery)
  )
}

/**
 * Sort orders
 */
export function sortOrders(
  orders: AdminOrder[],
  sortBy: 'date-asc' | 'date-desc' | 'total-asc' | 'total-desc'
): AdminOrder[] {
  const sorted = [...orders]
  switch (sortBy) {
    case 'date-asc':
      return sorted.sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      )
    case 'date-desc':
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    case 'total-asc':
      return sorted.sort((a, b) => a.total - b.total)
    case 'total-desc':
      return sorted.sort((a, b) => b.total - a.total)
    default:
      return sorted
  }
}

/**
 * Dashboard statistics
 */
export type DashboardStats = {
  todayOrders: number
  weekRevenue: number
  pendingOrders: number
  totalProducts: number
}

/**
 * Calculate dashboard stats
 */
export function getDashboardStats(): DashboardStats {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay())

  // Today's orders (using a fixed "today" date for consistent mock data)
  // In real app, would use actual today
  const mockToday = new Date('2024-02-14')
  const todayOrders = adminOrders.filter((order) => {
    const orderDate = new Date(order.createdAt)
    return (
      orderDate.getFullYear() === mockToday.getFullYear() &&
      orderDate.getMonth() === mockToday.getMonth() &&
      orderDate.getDate() === mockToday.getDate()
    )
  }).length

  // Week revenue (all non-cancelled orders from this week)
  const mockWeekStart = new Date('2024-02-11') // Sunday of mock week
  const weekRevenue = adminOrders
    .filter((order) => {
      const orderDate = new Date(order.createdAt)
      return orderDate >= mockWeekStart && order.status !== 'cancelled'
    })
    .reduce((sum, order) => sum + order.total, 0)

  // Pending orders (status = pending)
  const pendingOrders = adminOrders.filter(
    (order) => order.status === 'pending'
  ).length

  // Total products (flowers)
  const totalProducts = flowers.length

  return {
    todayOrders,
    weekRevenue,
    pendingOrders,
    totalProducts,
  }
}

/**
 * Get recent orders for dashboard
 */
export function getRecentOrders(limit: number = 10): AdminOrder[] {
  return sortOrders(adminOrders, 'date-desc').slice(0, limit)
}

/**
 * Status transition rules
 */
export const statusTransitions: Record<OrderStatus, OrderStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['out-for-delivery', 'cancelled'],
  'out-for-delivery': ['delivered', 'cancelled'],
  delivered: [], // Terminal state
  cancelled: [], // Terminal state
}

/**
 * Get allowed next statuses for an order
 */
export function getAllowedStatusTransitions(currentStatus: OrderStatus): OrderStatus[] {
  return statusTransitions[currentStatus]
}
