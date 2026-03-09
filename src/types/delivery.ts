/** Delivery type options */
export type DeliveryType = 'standard' | 'express' | 'same-day'

/** Available time slots for delivery */
export type TimeSlot = 'morning' | 'afternoon' | 'evening'

/** Delivery option configuration */
export type DeliveryOption = {
  id: DeliveryType
  name: string
  description: string
  price: number | null  // null = calculated based on subtotal
  minDays: number
  maxDays: number
  emoji: string
}

/** Time slot configuration */
export type TimeSlotOption = {
  id: TimeSlot
  name: string
  startTime: string
  endTime: string
  description: string
}

/** Delivery address form data */
export type DeliveryAddress = {
  recipientName: string
  street: string
  apt: string
  city: string
  state: string
  zip: string
  phone: string
  instructions: string
}

/** Full delivery selection state */
export type DeliverySelection = {
  type: DeliveryType | null
  date: string | null  // ISO date string YYYY-MM-DD
  timeSlot: TimeSlot | null
  address: DeliveryAddress
}
