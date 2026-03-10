'use client'

import { useEffect, useState, Suspense, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { useRouter, Link } from '@/i18n/navigation'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { CheckCircle, Package, Calendar, Clock, ArrowRight, Loader2, Printer, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useHydratedCart, useCartStore } from '@/stores/cart-store'
import { useDeliveryStore, useHydratedDelivery } from '@/stores/delivery-store'
import { useCheckoutStore, useHydratedCheckout } from '@/stores/checkout-store'
import { useHydratedCurrency } from '@/stores/currency-store'
import { formatPrice } from '@/lib/format'
import type { TimeSlot } from '@/types/delivery'

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { data: session } = useSession()
  const t = useTranslations('checkout.confirmation')
  const tTime = useTranslations('checkout.timeSlots')
  
  const { items, totalPrice, hydrated: cartHydrated } = useHydratedCart()
  const clearCart = useCartStore((state) => state.clearCart)
  
  const {
    deliveryDate,
    timeSlot,
    address,
    deliveryType,
    getDeliveryFee,
    hydrated: deliveryHydrated,
  } = useHydratedDelivery()
  const clearDelivery = useDeliveryStore((state) => state.clearDelivery)
  
  const { guestEmail, hydrated: checkoutHydrated } = useHydratedCheckout()
  const resetCheckout = useCheckoutStore((state) => state.resetCheckout)
  const { currency } = useHydratedCurrency()
  
  const [password, setPassword] = useState('')
  const [creatingAccount, setCreatingAccount] = useState(false)
  const [accountCreated, setAccountCreated] = useState(false)
  const [cleared, setCleared] = useState(false)

  const orderNumber = searchParams.get('orderNumber') || 'BFB-XXXX-XXXX'

  const timeSlotLabels: Record<TimeSlot, string> = {
    morning: tTime('morningRange'),
    afternoon: tTime('afternoonRange'),
    evening: tTime('eveningRange'),
  }
  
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
    if (!dateStr) return t('notSpecified')
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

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
  const subtotal = totalPrice
  const deliveryFee = getDeliveryFee(subtotal)
  const orderTotal = subtotal + deliveryFee

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 print:py-4">
      <div className="max-w-2xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8 print:mb-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center print:hidden">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          {/* Print header */}
          <div className="hidden print:block mb-4">
            <h1 className="text-2xl font-bold">{t('brandName')}</h1>
            <p className="text-sm text-gray-500">{t('orderConfirmation')}</p>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 print:text-xl">
            {t('orderConfirmed')}
          </h1>
          <p className="text-muted-foreground print:text-sm">
            {t('thankYou')}{' '}
            <span className="font-medium text-foreground">{contactEmail || t('yourEmail')}</span>.
          </p>
        </div>

        {/* Print Button */}
        <div className="flex justify-end mb-4 print:hidden">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            {t('printReceipt')}
          </Button>
        </div>

        {/* Order Number */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6 text-center print:p-4 print:border print:border-gray-300">
          <p className="text-sm text-muted-foreground mb-1">{t('orderNumber')}</p>
          <p className="text-2xl font-bold text-primary print:text-xl">{orderNumber}</p>
        </div>

        {/* Order Details */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6 space-y-4 print:p-4 print:border print:border-gray-300">
          <h2 className="text-lg font-semibold flex items-center gap-2 print:text-base">
            <Package className="h-5 w-5 text-primary print:hidden" />
            {t('orderDetails')}
          </h2>

          {/* Items summary */}
          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.unitPrice * item.quantity, currency)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-border space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('subtotal')}</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t('delivery')}</span>
                  <span>{deliveryFee === 0 ? t('free') : formatPrice(deliveryFee || 0, currency)}</span>
                </div>
                <div className="pt-2 border-t border-border flex justify-between font-semibold">
                  <span>{t('total')}</span>
                  <span className="text-primary">{formatPrice(orderTotal, currency)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Delivery info */}
          <div className="pt-4 border-t border-border space-y-3">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
              {t('deliveryInformation')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5 print:hidden" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t('deliveryDate')}</p>
                    <p className="font-medium">{formatDate(deliveryDate)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5 print:hidden" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t('timeSlot')}</p>
                    <p className="font-medium">
                      {timeSlot ? timeSlotLabels[timeSlot] : t('notSpecified')}
                    </p>
                  </div>
                </div>
                {deliveryType && (
                  <div>
                    <p className="text-sm text-muted-foreground">{t('deliveryType')}</p>
                    <p className="font-medium capitalize">{deliveryType.replace('-', ' ')}</p>
                  </div>
                )}
              </div>
              {address.recipientName && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 print:hidden" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t('deliveringTo')}</p>
                    <p className="font-medium">{address.recipientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {address.street}
                      {address.apt && `, ${address.apt}`}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {address.city}, {address.state} {address.zip}
                    </p>
                    {address.phone && (
                      <p className="text-sm text-muted-foreground mt-1">📱 {address.phone}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            {address.instructions && (
              <div className="bg-secondary/50 rounded-lg p-3 mt-2">
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">{t('deliveryInstructions')}:</span> {address.instructions}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Estimated Delivery Notice */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6 print:p-3">
          <p className="text-sm text-center">
            <span className="font-medium">🌷 {t('estimatedDelivery')}</span>{' '}
            {formatDate(deliveryDate)} between {timeSlot ? timeSlotLabels[timeSlot] : t('yourSelectedTime')}
          </p>
        </div>

        {/* Create Account Section - Only for guests (hide on print) */}
        {!session?.user && !accountCreated && (
          <div className="bg-secondary/30 border border-border rounded-lg p-6 mb-6 print:hidden">
            <h2 className="text-lg font-semibold mb-2">
              {t('createAccount')}
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              {t('createAccountDesc')}
            </p>
            
            <div className="space-y-3">
              <div>
                <label htmlFor="confirm-email" className="text-sm font-medium">
                  {t('email')}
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
                  {t('createPassword')}
                </label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder={t('passwordPlaceholder')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={creatingAccount}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {t('passwordMinLength')}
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
                      {t('creating')}
                    </>
                  ) : (
                    t('createAccountBtn')
                  )}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => router.push('/')}
                >
                  {t('noThanks')}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Account Created Success (hide on print) */}
        {accountCreated && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6 print:hidden">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="h-5 w-5" />
              <p className="font-medium">{t('accountCreated')}</p>
            </div>
            <p className="text-sm text-green-600 mt-1">
              {t('accountCreatedDesc')}
            </p>
          </div>
        )}

        {/* Actions (hide on print) */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center print:hidden">
          {session?.user && (
            <Button asChild>
              <Link href="/orders">
                {t('viewMyOrders')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          )}
          <Button variant="outline" asChild>
            <Link href="/shop">{t('continueShopping')}</Link>
          </Button>
        </div>

        {/* Print Footer */}
        <div className="hidden print:block mt-8 pt-4 border-t border-gray-300 text-center text-sm text-gray-500">
          <p>{t('printThankYou')}</p>
          <p className="mt-1">{t('printContact')}</p>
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
