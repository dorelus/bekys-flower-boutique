'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { ArrowLeft, Loader2, Lock, Mail, MapPin, Calendar, Clock, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactForm } from './contact-form'
import { useHydratedCart } from '@/stores/cart-store'
import { useDeliveryStore } from '@/stores/delivery-store'
import { useCheckoutStore } from '@/stores/checkout-store'
import type { DeliveryType, TimeSlot } from '@/types/delivery'

const deliveryTypeLabels: Record<DeliveryType, string> = {
  standard: 'Standard Delivery',
  express: 'Express Delivery',
  'same-day': 'Same Day Delivery',
}

const timeSlotLabels: Record<TimeSlot, string> = {
  morning: '9 AM - 12 PM',
  afternoon: '12 PM - 5 PM',
  evening: '5 PM - 8 PM',
}

type ReviewStepProps = {
  onBack: () => void
}

export function ReviewStep({ onBack }: ReviewStepProps) {
  const router = useRouter()
  const { data: session } = useSession()
  const { items, totalPrice } = useHydratedCart()
  
  const deliveryType = useDeliveryStore((state) => state.deliveryType)
  const deliveryDate = useDeliveryStore((state) => state.deliveryDate)
  const timeSlot = useDeliveryStore((state) => state.timeSlot)
  const address = useDeliveryStore((state) => state.address)
  const getDeliveryFee = useDeliveryStore((state) => state.getDeliveryFee)
  
  const guestEmail = useCheckoutStore((state) => state.guestEmail)
  const setGuestEmail = useCheckoutStore((state) => state.setGuestEmail)
  const placeOrder = useCheckoutStore((state) => state.placeOrder)
  
  const [emailError, setEmailError] = useState('')
  const [loading, setLoading] = useState(false)

  const deliveryFee = getDeliveryFee(totalPrice)
  const total = totalPrice + deliveryFee

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return ''
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  const validateEmail = (email: string): boolean => {
    if (!email.trim()) {
      setEmailError('Email is required')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address')
      return false
    }
    setEmailError('')
    return true
  }

  const handlePlaceOrder = async () => {
    // Validate email for guests
    if (!session?.user && !validateEmail(guestEmail)) {
      return
    }

    setLoading(true)

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Place the order
    const { orderId, orderNumber } = placeOrder()

    // Redirect to confirmation page
    router.push(`/checkout/confirmation?orderId=${orderId}&orderNumber=${orderNumber}`)
  }

  return (
    <div className="space-y-8">
      {/* Back button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="mb-4"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Delivery
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <section className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Contact Information</h2>
            </div>
            
            {session?.user ? (
              <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-medium text-primary">
                    {session.user.name?.[0]?.toUpperCase() || 'U'}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{session.user.name}</p>
                  <p className="text-sm text-muted-foreground">{session.user.email}</p>
                </div>
              </div>
            ) : (
              <ContactForm
                email={guestEmail}
                onEmailChange={(email) => {
                  setGuestEmail(email)
                  if (emailError) validateEmail(email)
                }}
                error={emailError}
                disabled={loading}
              />
            )}
          </section>

          {/* Delivery Details */}
          <section className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Delivery Details</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">{formatDate(deliveryDate)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">
                      {timeSlot ? timeSlotLabels[timeSlot] : ''}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-1">Delivering to</p>
                <p className="font-medium">{address.recipientName}</p>
                <p className="text-sm text-muted-foreground">
                  {address.street}
                  {address.apt && `, ${address.apt}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {address.city}, {address.state} {address.zip}
                </p>
                <p className="text-sm text-muted-foreground">{address.phone}</p>
                {address.instructions && (
                  <p className="text-sm text-muted-foreground mt-2 italic">
                    &quot;{address.instructions}&quot;
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Order Items */}
          <section className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Order Items</h2>
            </div>
            
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                  {item.imageUrl && (
                    <div className="w-16 h-16 rounded-lg bg-secondary overflow-hidden flex-shrink-0 relative">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {item.quantity} × ${item.unitPrice.toFixed(2)}
                    </p>
                  </div>
                  <p className="font-medium">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar - Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold">Order Summary</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Subtotal ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {deliveryType ? deliveryTypeLabels[deliveryType] : 'Delivery'}
                </span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${deliveryFee.toFixed(2)}`
                  )}
                </span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={handlePlaceOrder}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Place Order
                </>
              )}
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              By placing your order, you agree to our terms and conditions
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
