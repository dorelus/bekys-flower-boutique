import { NextResponse } from 'next/server'

/**
 * Mock payment intent creation endpoint
 * 
 * TODO: Replace with real Stripe integration:
 * - import Stripe from 'stripe'
 * - const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
 * - const paymentIntent = await stripe.paymentIntents.create({ amount, currency, ... })
 */

type CreatePaymentRequest = {
  amount: number
  currency: string
  items: Array<{
    id: string
    name: string
    quantity: number
    unitPrice: number
  }>
  deliveryType: string
  customerEmail: string
}

type CreatePaymentResponse = {
  clientSecret: string
  paymentIntentId: string
}

/** Generate a mock payment intent ID */
function generateMockPaymentIntentId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 11)
  return `pi_mock_${timestamp}_${random}`
}

/** Generate a mock client secret */
function generateMockClientSecret(paymentIntentId: string): string {
  const random = Math.random().toString(36).substring(2, 26)
  return `${paymentIntentId}_secret_${random}`
}

export async function POST(request: Request): Promise<NextResponse<CreatePaymentResponse | { error: string }>> {
  try {
    const body = await request.json() as CreatePaymentRequest
    
    const { amount, currency, items, deliveryType, customerEmail } = body
    
    // Validate required fields
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      )
    }
    
    if (!currency) {
      return NextResponse.json(
        { error: 'Currency is required' },
        { status: 400 }
      )
    }
    
    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'At least one item is required' },
        { status: 400 }
      )
    }
    
    if (!customerEmail) {
      return NextResponse.json(
        { error: 'Customer email is required' },
        { status: 400 }
      )
    }
    
    // TODO: Real Stripe implementation would be:
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: Math.round(amount * 100), // Stripe uses cents
    //   currency,
    //   receipt_email: customerEmail,
    //   metadata: {
    //     deliveryType,
    //     itemCount: items.length.toString(),
    //   },
    // })
    
    // Mock payment intent creation
    const paymentIntentId = generateMockPaymentIntentId()
    const clientSecret = generateMockClientSecret(paymentIntentId)
    
    // Log for debugging (remove in production)
    console.log('[Mock Payment] Created payment intent:', {
      paymentIntentId,
      amount,
      currency,
      customerEmail,
      deliveryType,
      itemCount: items.length,
    })
    
    return NextResponse.json({
      clientSecret,
      paymentIntentId,
    })
    
  } catch (error) {
    console.error('[Mock Payment] Error creating payment intent:', error)
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    )
  }
}
