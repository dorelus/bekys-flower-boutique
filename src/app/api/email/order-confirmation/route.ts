import { NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'
import {
  generateOrderConfirmationEmail,
  type OrderConfirmationEmailData,
} from '@/lib/email-templates/order-confirmation'

type OrderConfirmationRequest = OrderConfirmationEmailData & {
  to: string
}

type OrderConfirmationResponse = {
  success: boolean
  messageId?: string
  error?: string
}

export async function POST(
  request: Request
): Promise<NextResponse<OrderConfirmationResponse>> {
  try {
    const body = (await request.json()) as OrderConfirmationRequest

    const { to, ...orderData } = body

    // Validate required fields
    if (!to || !orderData.orderNumber) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields: to, orderNumber',
      })
    }

    // Generate the email HTML
    const html = generateOrderConfirmationEmail(orderData)

    // Use locale-aware subject
    const emailLocale = orderData.locale === 'en' ? 'en' : 'ro'
    const subject = emailLocale === 'ro'
      ? `Comandă confirmată! 🌸 ${orderData.orderNumber}`
      : `Order Confirmed! 🌸 ${orderData.orderNumber}`

    // Send the email
    const result = await sendEmail({
      to,
      subject,
      html,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('[Order Confirmation Email] Error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to send order confirmation email',
    })
  }
}
