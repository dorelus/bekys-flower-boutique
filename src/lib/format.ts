import type { Currency } from '@/stores/currency-store'

/** Fixed exchange rate: 1 USD = 4.5 RON */
export const USD_TO_RON_RATE = 4.5

/**
 * Convert an amount between currencies using the fixed rate.
 */
export function convertPrice(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount
  if (from === 'RON' && to === 'USD') return amount / USD_TO_RON_RATE
  if (from === 'USD' && to === 'RON') return amount * USD_TO_RON_RATE
  return amount
}

/**
 * Format a price for display.
 * Amount is always in RON (base currency).
 * If currency is 'USD', converts to USD first, then formats.
 *
 * RON format: "123,45 lei"
 * USD format: "$123.45"
 */
export function formatPrice(amount: number, currency: Currency = 'RON'): string {
  if (currency === 'USD') {
    const usdAmount = amount / USD_TO_RON_RATE
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(usdAmount)
  }

  // RON formatting: "123,45 lei"
  const formatted = new Intl.NumberFormat('ro-RO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return `${formatted} lei`
}
