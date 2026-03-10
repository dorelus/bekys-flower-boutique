import type { DeliveryType, DeliveryOption, TimeSlot, TimeSlotOption } from '@/types/delivery'

/** Free delivery threshold in RON */
export const FREE_DELIVERY_THRESHOLD = 225

/** Same-day delivery cutoff hour (24-hour format, local time) */
export const SAME_DAY_CUTOFF_HOUR = 12

/** Standard delivery fee when under threshold */
export const STANDARD_DELIVERY_FEE = 36

/** Express delivery flat fee */
export const EXPRESS_DELIVERY_FEE = 67.50

/** Same-day delivery flat fee */
export const SAME_DAY_DELIVERY_FEE = 112.50

/** All available delivery options */
export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'standard',
    name: 'Standard Delivery',
    description: '2-3 business days',
    price: null, // Calculated: free over 225 lei, otherwise 36 lei
    minDays: 2,
    maxDays: 3,
    emoji: '📦',
  },
  {
    id: 'express',
    name: 'Express Delivery',
    description: 'Next business day',
    price: EXPRESS_DELIVERY_FEE,
    minDays: 1,
    maxDays: 1,
    emoji: '🚀',
  },
  {
    id: 'same-day',
    name: 'Same-Day Delivery',
    description: 'Today (order before 12pm)',
    price: SAME_DAY_DELIVERY_FEE,
    minDays: 0,
    maxDays: 0,
    emoji: '⚡',
  },
]

/** Available time slots */
export const TIME_SLOTS: TimeSlotOption[] = [
  {
    id: 'morning',
    name: 'Morning',
    startTime: '8:00 AM',
    endTime: '12:00 PM',
    description: '8am - 12pm',
  },
  {
    id: 'afternoon',
    name: 'Afternoon',
    startTime: '12:00 PM',
    endTime: '5:00 PM',
    description: '12pm - 5pm',
  },
  {
    id: 'evening',
    name: 'Evening',
    startTime: '5:00 PM',
    endTime: '8:00 PM',
    description: '5pm - 8pm',
  },
]

/**
 * Blocked dates for delivery (holidays, etc.)
 * Format: YYYY-MM-DD
 * Note: Using a function to ensure dates are always relative to the current year
 */
export function getBlockedDates(): string[] {
  const currentYear = new Date().getFullYear()
  const nextYear = currentYear + 1
  
  return [
    // This year
    `${currentYear}-01-01`, // New Year's Day
    `${currentYear}-12-25`, // Christmas Day
    `${currentYear}-12-26`, // Day after Christmas
    `${currentYear}-07-04`, // Independence Day
    `${currentYear}-11-28`, // Thanksgiving (approximate)
    // Next year (for dates in December)
    `${nextYear}-01-01`, // New Year's Day
  ]
}

/**
 * Check if a date is a Sunday
 */
export function isSunday(date: Date): boolean {
  return date.getDay() === 0
}

/**
 * Check if a date is blocked (holiday)
 */
export function isBlockedDate(date: Date): boolean {
  const dateStr = formatDateToISO(date)
  return getBlockedDates().includes(dateStr)
}

/**
 * Format date to ISO string (YYYY-MM-DD)
 */
export function formatDateToISO(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Parse ISO date string to Date object
 */
export function parseISODate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/**
 * Check if same-day delivery is available based on current time
 */
export function isSameDayAvailable(): boolean {
  const now = new Date()
  const currentHour = now.getHours()
  return currentHour < SAME_DAY_CUTOFF_HOUR
}

/**
 * Get the delivery price based on type and subtotal
 */
export function getDeliveryPrice(type: DeliveryType, subtotal: number): number {
  switch (type) {
    case 'standard':
      return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE
    case 'express':
      return EXPRESS_DELIVERY_FEE
    case 'same-day':
      return SAME_DAY_DELIVERY_FEE
    default:
      return 0
  }
}

/**
 * Get the delivery option details by ID
 */
export function getDeliveryOption(type: DeliveryType): DeliveryOption | undefined {
  return DELIVERY_OPTIONS.find((opt) => opt.id === type)
}

/**
 * Get time slot details by ID
 */
export function getTimeSlotOption(slot: TimeSlot): TimeSlotOption | undefined {
  return TIME_SLOTS.find((s) => s.id === slot)
}

/**
 * Add business days to a date (skipping Sundays and blocked dates)
 */
export function addBusinessDays(startDate: Date, days: number): Date {
  const result = new Date(startDate)
  let addedDays = 0
  
  while (addedDays < days) {
    result.setDate(result.getDate() + 1)
    if (!isSunday(result) && !isBlockedDate(result)) {
      addedDays++
    }
  }
  
  return result
}

/**
 * Get the minimum delivery date for a delivery type
 */
export function getMinDeliveryDate(type: DeliveryType): Date {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const option = getDeliveryOption(type)
  if (!option) return today
  
  if (type === 'same-day') {
    // Same-day: today if before cutoff and not Sunday/holiday
    if (isSameDayAvailable() && !isSunday(today) && !isBlockedDate(today)) {
      return today
    }
    // Otherwise fall back to next business day
    return addBusinessDays(today, 1)
  }
  
  // For standard and express, add minimum business days
  return addBusinessDays(today, option.minDays)
}

/**
 * Get available delivery dates for a delivery type (next 30 days)
 */
export function getAvailableDates(type: DeliveryType): Date[] {
  const dates: Date[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const minDate = getMinDeliveryDate(type)
  const option = getDeliveryOption(type)
  
  if (!option) return dates
  
  // For same-day, only today is available (if conditions met)
  if (type === 'same-day') {
    if (isSameDayAvailable() && !isSunday(today) && !isBlockedDate(today)) {
      dates.push(new Date(today))
    }
    return dates
  }
  
  // For other types, iterate through next 30 days
  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() + i)
    
    // Skip if before minimum date
    if (date < minDate) continue
    
    // Skip Sundays and blocked dates
    if (isSunday(date) || isBlockedDate(date)) continue
    
    dates.push(date)
  }
  
  return dates
}

/**
 * Check if a specific date is available for a delivery type
 */
export function isDateAvailable(date: Date, type: DeliveryType): boolean {
  // Check if it's a Sunday or blocked
  if (isSunday(date) || isBlockedDate(date)) return false
  
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)
  
  const minDate = getMinDeliveryDate(type)
  minDate.setHours(0, 0, 0, 0)
  
  // For same-day, only today
  if (type === 'same-day') {
    return date.getTime() === today.getTime() && isSameDayAvailable()
  }
  
  // Check if date is at or after minimum
  return date >= minDate
}

/**
 * Format a date for display
 */
export function formatDeliveryDate(date: Date, locale: string = 'ro'): string {
  const intlLocale = locale === 'ro' ? 'ro-RO' : 'en-US'
  return date.toLocaleDateString(intlLocale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}
