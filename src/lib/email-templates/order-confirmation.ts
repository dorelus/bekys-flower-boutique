import type { DeliveryAddress } from '@/types/delivery'
import type { Currency } from '@/stores/currency-store'
import { formatPrice, formatDate } from '@/lib/format'

export type OrderConfirmationEmailData = {
  orderNumber: string
  items: Array<{
    name: string
    quantity: number
    unitPrice: number
    total: number
  }>
  subtotal: number
  deliveryFee: number
  total: number
  deliveryType: string
  deliveryDate: string
  timeSlot: string
  address: DeliveryAddress
  customerName: string
  locale?: string    // 'ro' | 'en', defaults to 'ro'
  currency?: string  // 'RON' | 'USD', defaults to 'RON'
}

type EmailLocale = 'ro' | 'en'

const emailStrings: Record<EmailLocale, {
  subject: (orderNumber: string) => string
  headerTitle: string
  headerSubtitle: string
  orderNumberLabel: string
  greeting: (name: string) => string
  thankYouMessage: string
  orderDetailsHeading: string
  subtotalLabel: string
  deliveryLabel: string
  freeLabel: string
  totalLabel: string
  deliveryInfoHeading: string
  deliveryTypeLabel: string
  deliveryDateLabel: string
  timeWindowLabel: string
  deliveringToLabel: string
  footerQuestion: string
  footerContact: string
  footerCopyright: (year: number) => string
  deliveryTypes: Record<string, string>
  timeSlots: Record<string, string>
}> = {
  en: {
    subject: (orderNumber) => `Order Confirmed! 🌸 ${orderNumber}`,
    headerTitle: '🌸 Beky\'s Flower Boutique',
    headerSubtitle: 'Your order has been confirmed!',
    orderNumberLabel: 'Order Number',
    greeting: (name) => `Hi ${name || 'there'},`,
    thankYouMessage: 'Thank you for your order! We\'re preparing your beautiful flowers with care.',
    orderDetailsHeading: 'Order Details',
    subtotalLabel: 'Subtotal',
    deliveryLabel: 'Delivery',
    freeLabel: 'FREE',
    totalLabel: 'Total',
    deliveryInfoHeading: 'Delivery Information',
    deliveryTypeLabel: 'Delivery Type',
    deliveryDateLabel: 'Delivery Date',
    timeWindowLabel: 'Time Window',
    deliveringToLabel: 'Delivering To',
    footerQuestion: 'Questions about your order?',
    footerContact: 'Reply to this email or contact us at orders@bekysflowerboutique.com',
    footerCopyright: (year) => `© ${year} Beky's Flower Boutique. Made with 💐`,
    deliveryTypes: {
      standard: 'Standard Delivery',
      express: 'Express Delivery',
      'same-day': 'Same-Day Delivery',
    },
    timeSlots: {
      morning: '9 AM - 12 PM',
      afternoon: '12 PM - 5 PM',
      evening: '5 PM - 8 PM',
    },
  },
  ro: {
    subject: (orderNumber) => `Comandă confirmată! 🌸 ${orderNumber}`,
    headerTitle: '🌸 Beky\'s Flower Boutique',
    headerSubtitle: 'Comanda dumneavoastră a fost confirmată!',
    orderNumberLabel: 'Număr comandă',
    greeting: (name) => `Bună ${name || 'ziua'},`,
    thankYouMessage: 'Vă mulțumim pentru comandă! Pregătim florile dumneavoastră cu grijă.',
    orderDetailsHeading: 'Detalii comandă',
    subtotalLabel: 'Subtotal',
    deliveryLabel: 'Livrare',
    freeLabel: 'GRATUITĂ',
    totalLabel: 'Total',
    deliveryInfoHeading: 'Informații livrare',
    deliveryTypeLabel: 'Tip livrare',
    deliveryDateLabel: 'Data livrării',
    timeWindowLabel: 'Interval orar',
    deliveringToLabel: 'Se livrează la',
    footerQuestion: 'Aveți întrebări despre comandă?',
    footerContact: 'Răspundeți la acest email sau contactați-ne la orders@bekysflowerboutique.com',
    footerCopyright: (year) => `© ${year} Beky's Flower Boutique. Realizat cu 💐`,
    deliveryTypes: {
      standard: 'Livrare standard',
      express: 'Livrare express',
      'same-day': 'Livrare în aceeași zi',
    },
    timeSlots: {
      morning: '9:00 - 12:00',
      afternoon: '12:00 - 17:00',
      evening: '17:00 - 20:00',
    },
  },
}

/**
 * Generate HTML email template for order confirmation
 * Uses table-based layout for maximum email client compatibility
 */
export function generateOrderConfirmationEmail(data: OrderConfirmationEmailData): string {
  const {
    orderNumber,
    items,
    subtotal,
    deliveryFee,
    total,
    deliveryType,
    deliveryDate,
    timeSlot,
    address,
    customerName,
    locale: rawLocale,
    currency: rawCurrency,
  } = data

  const locale = (rawLocale === 'en' ? 'en' : 'ro') as EmailLocale
  const currency = (rawCurrency === 'USD' ? 'USD' : 'RON') as Currency
  const t = emailStrings[locale]

  const itemsHtml = items
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #FDE7F3;">
            <span style="color: #1F2937; font-weight: 500;">${item.name}</span>
            <span style="color: #6B7280;"> × ${item.quantity}</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #FDE7F3; text-align: right; color: #1F2937;">
            ${formatPrice(item.total, currency)}
          </td>
        </tr>
      `
    )
    .join('')

  return `
<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t.subject(orderNumber)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FFF0F5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FFF0F5;">
    <tr>
      <td style="padding: 40px 20px;">
        <!-- Main Container -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
          
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 30px; text-align: center; background-color: #DB2777; border-radius: 12px 12px 0 0;">
              <h1 style="margin: 0 0 8px; font-size: 28px; color: #FFFFFF;">
                ${t.headerTitle}
              </h1>
              <p style="margin: 0; font-size: 18px; color: #FDE7F3;">
                ${t.headerSubtitle}
              </p>
            </td>
          </tr>

          <!-- Order Number -->
          <tr>
            <td style="padding: 30px 40px; text-align: center; border-bottom: 1px solid #FDE7F3;">
              <p style="margin: 0 0 4px; font-size: 14px; color: #6B7280; text-transform: uppercase; letter-spacing: 1px;">
                ${t.orderNumberLabel}
              </p>
              <p style="margin: 0; font-size: 24px; font-weight: bold; color: #DB2777;">
                ${orderNumber}
              </p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding: 30px 40px 20px;">
              <p style="margin: 0; font-size: 16px; color: #1F2937;">
                ${t.greeting(customerName)}
              </p>
              <p style="margin: 12px 0 0; font-size: 16px; color: #4B5563; line-height: 1.6;">
                ${t.thankYouMessage}
              </p>
            </td>
          </tr>

          <!-- Items Section -->
          <tr>
            <td style="padding: 0 40px 20px;">
              <h2 style="margin: 0 0 16px; font-size: 18px; color: #1F2937; border-bottom: 2px solid #DB2777; padding-bottom: 8px;">
                ${t.orderDetailsHeading}
              </h2>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${itemsHtml}
              </table>
            </td>
          </tr>

          <!-- Order Summary -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #FDF2F8; border-radius: 8px; padding: 16px;">
                <tr>
                  <td style="padding: 8px 16px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="color: #6B7280; padding: 4px 0;">${t.subtotalLabel}</td>
                        <td style="text-align: right; color: #1F2937; padding: 4px 0;">${formatPrice(subtotal, currency)}</td>
                      </tr>
                      <tr>
                        <td style="color: #6B7280; padding: 4px 0;">${t.deliveryLabel}</td>
                        <td style="text-align: right; color: #1F2937; padding: 4px 0;">${deliveryFee === 0 ? t.freeLabel : formatPrice(deliveryFee, currency)}</td>
                      </tr>
                      <tr>
                        <td colspan="2" style="border-top: 1px solid #FBCFE8; padding-top: 8px; margin-top: 8px;"></td>
                      </tr>
                      <tr>
                        <td style="color: #1F2937; font-weight: bold; font-size: 18px; padding: 4px 0;">${t.totalLabel}</td>
                        <td style="text-align: right; color: #DB2777; font-weight: bold; font-size: 18px; padding: 4px 0;">${formatPrice(total, currency)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Delivery Details -->
          <tr>
            <td style="padding: 0 40px 30px;">
              <h2 style="margin: 0 0 16px; font-size: 18px; color: #1F2937; border-bottom: 2px solid #DB2777; padding-bottom: 8px;">
                ${t.deliveryInfoHeading}
              </h2>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="vertical-align: top; width: 50%; padding-right: 16px;">
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${t.deliveryTypeLabel}
                    </p>
                    <p style="margin: 0 0 16px; font-size: 15px; color: #1F2937;">
                      ${t.deliveryTypes[deliveryType] || deliveryType}
                    </p>
                    
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${t.deliveryDateLabel}
                    </p>
                    <p style="margin: 0 0 16px; font-size: 15px; color: #1F2937;">
                      ${formatDate(deliveryDate, locale, 'full')}
                    </p>
                    
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${t.timeWindowLabel}
                    </p>
                    <p style="margin: 0; font-size: 15px; color: #1F2937;">
                      ${t.timeSlots[timeSlot] || timeSlot}
                    </p>
                  </td>
                  <td style="vertical-align: top; width: 50%;">
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      ${t.deliveringToLabel}
                    </p>
                    <p style="margin: 0; font-size: 15px; color: #1F2937; line-height: 1.6;">
                      <strong>${address.recipientName}</strong><br>
                      ${address.street}${address.apt ? `, ${address.apt}` : ''}<br>
                      ${address.city}, ${address.state} ${address.zip}
                    </p>
                    ${address.phone ? `
                    <p style="margin: 12px 0 0; font-size: 14px; color: #6B7280;">
                      📱 ${address.phone}
                    </p>
                    ` : ''}
                    ${address.instructions ? `
                    <p style="margin: 12px 0 0; font-size: 14px; color: #6B7280;">
                      📝 ${address.instructions}
                    </p>
                    ` : ''}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; text-align: center; background-color: #FDF2F8; border-radius: 0 0 12px 12px;">
              <p style="margin: 0 0 8px; font-size: 14px; color: #1F2937;">
                ${t.footerQuestion}
              </p>
              <p style="margin: 0 0 16px; font-size: 14px; color: #6B7280;">
                ${t.footerContact}
              </p>
              <p style="margin: 0; font-size: 12px; color: #9CA3AF;">
                ${t.footerCopyright(new Date().getFullYear())}
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`.trim()
}
