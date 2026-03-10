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

type DateFormatStyle = 'short' | 'medium' | 'long' | 'full'

/**
 * Map locale codes to Intl locale strings.
 * 'ro' → 'ro-RO', 'en' → 'en-US'
 */
function toIntlLocale(locale: string): string {
  const map: Record<string, string> = {
    ro: 'ro-RO',
    en: 'en-US',
  }
  return map[locale] || locale
}

/**
 * Format a date string for display, locale-aware.
 *
 * Styles:
 *   'short'  → "10 mar." / "Mar 10" (month short, day)
 *   'medium' → "10 mar. 2026" / "Mar 10, 2026" (month short, day, year)
 *   'long'   → "10 martie 2026" / "March 10, 2026" (month long, day, year)
 *   'full'   → "luni, 10 martie 2026" / "Monday, March 10, 2026" (weekday, month long, day, year)
 */
export function formatDate(
  dateStr: string,
  locale: string = 'ro',
  style: DateFormatStyle = 'medium'
): string {
  // Append T00:00:00 if it's a date-only string (YYYY-MM-DD) to avoid timezone issues
  const date = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T00:00:00')
  const intlLocale = toIntlLocale(locale)

  const options: Intl.DateTimeFormatOptions = (() => {
    switch (style) {
      case 'short':
        return { month: 'short', day: 'numeric' }
      case 'medium':
        return { month: 'short', day: 'numeric', year: 'numeric' }
      case 'long':
        return { month: 'long', day: 'numeric', year: 'numeric' }
      case 'full':
        return { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }
    }
  })()

  return date.toLocaleDateString(intlLocale, options)
}

/**
 * Format a time from a datetime string, locale-aware.
 */
export function formatTime(dateStr: string, locale: string = 'ro'): string {
  const date = new Date(dateStr)
  return date.toLocaleTimeString(toIntlLocale(locale), {
    hour: 'numeric',
    minute: '2-digit',
  })
}

/**
 * Format a datetime string (date + time combined), locale-aware.
 */
export function formatDateTime(dateStr: string, locale: string = 'ro'): string {
  const date = new Date(dateStr)
  return date.toLocaleString(toIntlLocale(locale), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
