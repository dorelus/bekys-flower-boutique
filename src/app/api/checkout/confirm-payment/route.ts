import { NextResponse } from 'next/server'

/**
 * Mock payment confirmation endpoint
 * 
 * TODO: Replace with real Stripe integration:
 * - Stripe handles confirmation client-side with confirmCardPayment()
 * - This endpoint would instead be a webhook handler for payment_intent.succeeded
 * - Or you could use stripe.paymentIntents.confirm() for server-side confirmation
 */

type ConfirmPaymentRequest = {
  paymentIntentId: string
  cardNumber: string
  expiry: string
  cvc: string
  cardholderName: string
}

type ConfirmPaymentResponse = {
  status: 'succeeded' | 'failed'
  orderId?: string
  orderNumber?: string
  error?: string
}

/** Test card numbers for mock payment behavior */
const DECLINED_CARD = '4000000000000002'
const INSUFFICIENT_FUNDS_CARD = '4000000000009995'
const EXPIRED_CARD = '4000000000000069'

/** Generate a mock order ID */
function generateOrderId(): string {
  return `ord_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

/** Generate a human-readable order number */
function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `BFB-${year}-${random}`
}

/** Validate card number using Luhn algorithm */
function isValidCardNumber(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\s/g, '')
  
  // Basic length check
  if (!/^\d{13,19}$/.test(digits)) {
    return false
  }
  
  // Luhn algorithm
  let sum = 0
  let isEven = false
  
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10)
    
    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }
    
    sum += digit
    isEven = !isEven
  }
  
  return sum % 10 === 0
}

/** Validate expiry date */
function isValidExpiry(expiry: string): boolean {
  const match = expiry.match(/^(\d{2})\/(\d{2})$/)
  if (!match) return false
  
  const month = parseInt(match[1], 10)
  const year = parseInt(match[2], 10) + 2000
  
  if (month < 1 || month > 12) return false
  
  const now = new Date()
  const expiryDate = new Date(year, month, 0) // Last day of the expiry month
  
  return expiryDate >= now
}

/** Validate CVC */
function isValidCVC(cvc: string): boolean {
  return /^\d{3,4}$/.test(cvc)
}

/** Simulate network delay */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function POST(request: Request): Promise<NextResponse<ConfirmPaymentResponse>> {
  try {
    const body = await request.json() as ConfirmPaymentRequest
    
    const { paymentIntentId, cardNumber, expiry, cvc, cardholderName } = body
    
    // Clean card number (remove spaces)
    const cleanCardNumber = cardNumber.replace(/\s/g, '')
    
    // Validate payment intent ID
    if (!paymentIntentId || !paymentIntentId.startsWith('pi_')) {
      return NextResponse.json({
        status: 'failed',
        error: 'Invalid payment intent',
      })
    }
    
    // Validate cardholder name
    if (!cardholderName || cardholderName.trim().length < 2) {
      return NextResponse.json({
        status: 'failed',
        error: 'Please enter the cardholder name',
      })
    }
    
    // Validate card number
    if (!isValidCardNumber(cleanCardNumber)) {
      return NextResponse.json({
        status: 'failed',
        error: 'Invalid card number',
      })
    }
    
    // Validate expiry
    if (!isValidExpiry(expiry)) {
      return NextResponse.json({
        status: 'failed',
        error: 'Invalid or expired card',
      })
    }
    
    // Validate CVC
    if (!isValidCVC(cvc)) {
      return NextResponse.json({
        status: 'failed',
        error: 'Invalid security code',
      })
    }
    
    // Simulate payment processing delay (1.5s for realism)
    await delay(1500)
    
    // Check for test card numbers that should fail
    if (cleanCardNumber === DECLINED_CARD) {
      return NextResponse.json({
        status: 'failed',
        error: 'Your card was declined.',
      })
    }
    
    if (cleanCardNumber === INSUFFICIENT_FUNDS_CARD) {
      return NextResponse.json({
        status: 'failed',
        error: 'Your card has insufficient funds.',
      })
    }
    
    if (cleanCardNumber === EXPIRED_CARD) {
      return NextResponse.json({
        status: 'failed',
        error: 'Your card has expired.',
      })
    }
    
    // TODO: Real Stripe implementation:
    // - Client-side: stripe.confirmCardPayment(clientSecret, { payment_method: { card } })
    // - Server receives webhook event payment_intent.succeeded
    // - Or use server-side confirmation:
    //   const paymentIntent = await stripe.paymentIntents.confirm(paymentIntentId)
    //   if (paymentIntent.status !== 'succeeded') throw new Error(...)
    
    // Payment succeeded! Create order
    const orderId = generateOrderId()
    const orderNumber = generateOrderNumber()
    
    // Log for debugging (remove in production)
    console.log('[Mock Payment] Payment confirmed:', {
      paymentIntentId,
      orderId,
      orderNumber,
      cardLast4: cleanCardNumber.slice(-4),
    })
    
    return NextResponse.json({
      status: 'succeeded',
      orderId,
      orderNumber,
    })
    
  } catch (error) {
    console.error('[Mock Payment] Error confirming payment:', error)
    return NextResponse.json({
      status: 'failed',
      error: 'An unexpected error occurred. Please try again.',
    })
  }
}
