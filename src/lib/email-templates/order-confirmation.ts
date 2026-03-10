import type { DeliveryAddress } from '@/types/delivery'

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
}

const timeSlotLabels: Record<string, string> = {
  morning: '9 AM - 12 PM',
  afternoon: '12 PM - 5 PM',
  evening: '5 PM - 8 PM',
}

const deliveryTypeLabels: Record<string, string> = {
  standard: 'Standard Delivery',
  express: 'Express Delivery',
  'same-day': 'Same-Day Delivery',
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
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
  } = data

  const itemsHtml = items
    .map(
      (item) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #FDE7F3;">
            <span style="color: #1F2937; font-weight: 500;">${item.name}</span>
            <span style="color: #6B7280;"> × ${item.quantity}</span>
          </td>
          <td style="padding: 12px 0; border-bottom: 1px solid #FDE7F3; text-align: right; color: #1F2937;">
            ${formatPrice(item.total)}
          </td>
        </tr>
      `
    )
    .join('')

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation - ${orderNumber}</title>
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
                🌸 Beky's Flower Boutique
              </h1>
              <p style="margin: 0; font-size: 18px; color: #FDE7F3;">
                Your order has been confirmed!
              </p>
            </td>
          </tr>

          <!-- Order Number -->
          <tr>
            <td style="padding: 30px 40px; text-align: center; border-bottom: 1px solid #FDE7F3;">
              <p style="margin: 0 0 4px; font-size: 14px; color: #6B7280; text-transform: uppercase; letter-spacing: 1px;">
                Order Number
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
                Hi ${customerName || 'there'},
              </p>
              <p style="margin: 12px 0 0; font-size: 16px; color: #4B5563; line-height: 1.6;">
                Thank you for your order! We're preparing your beautiful flowers with care.
              </p>
            </td>
          </tr>

          <!-- Items Section -->
          <tr>
            <td style="padding: 0 40px 20px;">
              <h2 style="margin: 0 0 16px; font-size: 18px; color: #1F2937; border-bottom: 2px solid #DB2777; padding-bottom: 8px;">
                Order Details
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
                        <td style="color: #6B7280; padding: 4px 0;">Subtotal</td>
                        <td style="text-align: right; color: #1F2937; padding: 4px 0;">${formatPrice(subtotal)}</td>
                      </tr>
                      <tr>
                        <td style="color: #6B7280; padding: 4px 0;">Delivery</td>
                        <td style="text-align: right; color: #1F2937; padding: 4px 0;">${deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</td>
                      </tr>
                      <tr>
                        <td colspan="2" style="border-top: 1px solid #FBCFE8; padding-top: 8px; margin-top: 8px;"></td>
                      </tr>
                      <tr>
                        <td style="color: #1F2937; font-weight: bold; font-size: 18px; padding: 4px 0;">Total</td>
                        <td style="text-align: right; color: #DB2777; font-weight: bold; font-size: 18px; padding: 4px 0;">${formatPrice(total)}</td>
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
                Delivery Information
              </h2>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="vertical-align: top; width: 50%; padding-right: 16px;">
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      Delivery Type
                    </p>
                    <p style="margin: 0 0 16px; font-size: 15px; color: #1F2937;">
                      ${deliveryTypeLabels[deliveryType] || deliveryType}
                    </p>
                    
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      Delivery Date
                    </p>
                    <p style="margin: 0 0 16px; font-size: 15px; color: #1F2937;">
                      ${formatDate(deliveryDate)}
                    </p>
                    
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      Time Window
                    </p>
                    <p style="margin: 0; font-size: 15px; color: #1F2937;">
                      ${timeSlotLabels[timeSlot] || timeSlot}
                    </p>
                  </td>
                  <td style="vertical-align: top; width: 50%;">
                    <p style="margin: 0 0 4px; font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: 0.5px;">
                      Delivering To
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
                Questions about your order?
              </p>
              <p style="margin: 0 0 16px; font-size: 14px; color: #6B7280;">
                Reply to this email or contact us at orders@bekysflowerboutique.com
              </p>
              <p style="margin: 0; font-size: 12px; color: #9CA3AF;">
                © ${new Date().getFullYear()} Beky's Flower Boutique. Made with 💐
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
