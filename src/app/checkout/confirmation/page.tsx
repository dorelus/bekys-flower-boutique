'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { CheckCircle, Package, Calendar, Clock, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useHydratedCart, useCartStore } from '@/stores/cart-store'
import { useDeliveryStore, useHydratedDelivery } from '@/stores/delivery-store'
import { useCheckoutStore, useHydratedCheckout } from '@/stores/checkout-store'
import type { TimeSlot } from '@/types/delivery'

const timeSlotLabels: Record<TimeSlot, string> = {
  morning: '9 AM - 12 PM',
  afternoon: '12 PM - 5 PM',
  evening: '5 PM - 8 PM',
}

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { data: session } = useSession()
  
  const { items, totalPrice, hydrated: cartHydrated } = useHydratedCart()
  const clearCart = useCartStore((state) => state.clearCart)
  
  const { deliveryDate, timeSlot, address, hydrated: deliveryHydrated } = useHydratedDelivery()
  const clearDelivery = useDeliveryStore((state) => state.clearDelivery)
  
  const { guestEmail, hydrated: checkoutHydrated } = useHydratedCheckout()
  const resetCheckout = useCheckoutStore((state) => state.resetCheckout)
  
  const [password, setPassword] = useState('')
  const [creatingAccount, setCreatingAccount] = useState(false)
  const [accountCreated, setAccountCreated] = useState(false)
  const [cleared, setCleared] = useState(false)

  const orderNumber = searchParams.get('orderNumber') || 'BFB-XXXX-XXXX'
  
  // Clear cart and delivery info after order is placed (only once)
  useEffect(() => {
    if (cartHydrated && deliveryHydrated && checkoutHydrated && !cleared) {
      // Small delay to ensure the page has rendered with the data
      const timer = setTimeout(() => {
        clearCart()
        clearDelivery()
        resetCheckout()
        setCleared(true)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [cartHydrated, deliveryHydrated, checkoutHydrated, cleared, clearCart, clearDelivery, resetCheckout])

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Not specified'
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  const handleCreateAccount = async () => {
    setCreatingAccount(true)
    
    // Simulate account creation - in production this would call an API
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // For demo, just show success
    setAccountCreated(true)
    setCreatingAccount(false)
  }

  // Loading state
  if (!cartHydrated || !deliveryHydrated || !checkoutHydrated) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  const contactEmail = session?.user?.email || guestEmail

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Order Confirmed!
          </h1>
          <p className="text-muted-foreground">
            Thank you for your order. We&apos;ll send a confirmation email to{' '}
            <span className="font-medium text-foreground">{contactEmail || 'your email'}</span>.
          </p>
        </div>

        {/* Order Number */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6 text-center">
          <p className="text-sm text-muted-foreground mb-1">Order Number</p>
          <p className="text-2xl font-bold text-primary">{orderNumber}</p>
        </div>

        {/* Order Details */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6 space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Order Details
          </h2>

          {/* Items summary */}
          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} × {item.quantity}
                  </span>
                  <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-border flex justify-between font-semibold">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Delivery info */}
          <div className="pt-4 border-t border-border space-y-3">
            <div className="flex items-start gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Delivery Date</p>
                <p className="font-medium">{formatDate(deliveryDate)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Time Slot</p>
                <p className="font-medium">
                  {timeSlot ? timeSlotLabels[timeSlot] : 'Not specified'}
                </p>
              </div>
            </div>
            {address.recipientName && (
              <div>
                <p className="text-sm text-muted-foreground">Delivering to</p>
                <p className="font-medium">{address.recipientName}</p>
                <p className="text-sm text-muted-foreground">
                  {address.street}
                  {address.apt && `, ${address.apt}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {address.city}, {address.state} {address.zip}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Create Account Section - Only for guests */}
        {!session?.user && !accountCreated && (
          <div className="bg-secondary/30 border border-border rounded-lg p-6 mb-6">
            <h2 className="text-lg font-semibold mb-2">
              Create an account to track your orders
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Save your delivery preferences and easily view your order history.
            </p>
            
            <div className="space-y-3">
              <div>
                <label htmlFor="confirm-email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="confirm-email"
                  type="email"
                  value={guestEmail}
                  disabled
                  className="bg-background"
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className="text-sm font-medium">
                  Create Password
                </label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={creatingAccount}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Must be at least 8 characters
                </p>
              </div>
              
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={handleCreateAccount}
                  disabled={password.length < 8 || creatingAccount}
                >
                  {creatingAccount ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Account'
                  )}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => router.push('/')}
                >
                  No thanks
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Account Created Success */}
        {accountCreated && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-5 w-5" />
              <p className="font-medium">Account created successfully!</p>
            </div>
            <p className="text-sm text-green-600 mt-1">
              You can now sign in to view your order history.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {session?.user && (
            <Button asChild>
              <Link href="/orders">
                View My Orders
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

function ConfirmationLoading() {
  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<ConfirmationLoading />}>
      <ConfirmationContent />
    </Suspense>
  )
}
