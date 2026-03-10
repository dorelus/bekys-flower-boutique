'use client'

import { useState, useEffect } from 'react'
import { useRouter } from '@/i18n/navigation'
import { Link } from '@/i18n/navigation'
import { useSession } from 'next-auth/react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowLeft, ShoppingBag, ChevronRight } from 'lucide-react'
import { useHydratedCart, useCartStore } from '@/stores/cart-store'
import { useDeliveryStore } from '@/stores/delivery-store'
import { useCheckoutStore, useHydratedCheckout } from '@/stores/checkout-store'
import type { DeliveryAddress } from '@/types/delivery'
import { Button } from '@/components/ui/button'
import {
  DeliveryTypeSelector,
  DatePicker,
  TimeSlotSelector,
  AddressForm,
  DeliverySummary,
  validateAddress,
  StepIndicator,
  ReviewStep,
  PaymentForm,
  OrderReviewCompact,
} from '@/components/checkout'
import type { CardData } from '@/components/checkout/payment-form'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

export default function CheckoutPage() {
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations('checkout')
  const { data: session } = useSession()
  const { items, totalPrice, hydrated: cartHydrated } = useHydratedCart()
  const clearCart = useCartStore((state) => state.clearCart)
  const { currency } = useHydratedCurrency()
  
  // Delivery store
  const deliveryType = useDeliveryStore((state) => state.deliveryType)
  const deliveryDate = useDeliveryStore((state) => state.deliveryDate)
  const timeSlot = useDeliveryStore((state) => state.timeSlot)
  const address = useDeliveryStore((state) => state.address)
  const hydrated = useDeliveryStore((state) => state.hydrated)
  const setDeliveryType = useDeliveryStore((state) => state.setDeliveryType)
  const setDeliveryDate = useDeliveryStore((state) => state.setDeliveryDate)
  const setTimeSlot = useDeliveryStore((state) => state.setTimeSlot)
  const setAddress = useDeliveryStore((state) => state.setAddress)
  const getDeliveryFee = useDeliveryStore((state) => state.getDeliveryFee)
  const clearDelivery = useDeliveryStore((state) => state.clearDelivery)
  
  // Checkout store
  const { currentStep, guestEmail, paymentError, hydrated: checkoutHydrated } = useHydratedCheckout()
  const setStep = useCheckoutStore((state) => state.setStep)
  const setPaymentStatus = useCheckoutStore((state) => state.setPaymentStatus)
  const setPaymentError = useCheckoutStore((state) => state.setPaymentError)
  const setPaymentIntentId = useCheckoutStore((state) => state.setPaymentIntentId)
  const placeOrder = useCheckoutStore((state) => state.placeOrder)
  const resetCheckout = useCheckoutStore((state) => state.resetCheckout)
  
  // Payment state
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  
  // Form validation state
  const [addressErrors, setAddressErrors] = useState<Partial<Record<keyof DeliveryAddress, string>>>({})
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  
  // Validate address on change if user has attempted to submit
  useEffect(() => {
    if (attemptedSubmit) {
      setAddressErrors(validateAddress(address, locale))
    }
  }, [address, attemptedSubmit, locale])

  // Loading state
  if (!cartHydrated || !hydrated || !checkoutHydrated) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse">
          <div className="h-10 bg-secondary rounded w-48 mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-48 bg-secondary rounded" />
              <div className="h-64 bg-secondary rounded" />
              <div className="h-96 bg-secondary rounded" />
            </div>
            <div className="h-80 bg-secondary rounded" />
          </div>
        </div>
      </div>
    )
  }

  // Empty cart - redirect to cart
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-secondary/50 flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            {t('emptyCartTitle')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            {t('emptyCartDescription')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg">
              <Link href="/shop">{t('browseCollection')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/custom">{t('buildCustom')}</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const deliveryFee = getDeliveryFee(totalPrice)
  const total = totalPrice + deliveryFee

  const handleContinueToReview = () => {
    setAttemptedSubmit(true)
    
    // Validate all required fields
    if (!deliveryType) {
      document.getElementById('delivery-type')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (!deliveryDate) {
      document.getElementById('delivery-date')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (!timeSlot) {
      document.getElementById('time-slot')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    
    const errors = validateAddress(address, locale)
    setAddressErrors(errors)
    
    if (Object.keys(errors).length > 0) {
      document.getElementById('address-form')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    
    // All valid - proceed to review step
    setStep('review')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToDelivery = () => {
    setStep('delivery')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleContinueToPayment = () => {
    setStep('payment')
    setPaymentError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBackToReview = () => {
    setStep('review')
    setPaymentError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePayment = async (cardData: CardData) => {
    const customerEmail = session?.user?.email || guestEmail
    
    try {
      setPaymentStatus('processing')
      setPaymentError(null)
      
      // Step 1: Create payment intent
      const createResponse = await fetch('/api/checkout/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          currency: currency.toLowerCase(),
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
          deliveryType,
          customerEmail,
        }),
      })
      
      if (!createResponse.ok) {
        const errorData = await createResponse.json()
        throw new Error(errorData.error || 'Failed to create payment')
      }
      
      const { paymentIntentId } = await createResponse.json()
      setPaymentIntentId(paymentIntentId)
      
      // Step 2: Confirm payment
      const confirmResponse = await fetch('/api/checkout/confirm-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentIntentId,
          ...cardData,
          // Order details for confirmation email
          customerEmail,
          items: items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.unitPrice * item.quantity,
          })),
          subtotal: totalPrice,
          deliveryFee,
          total,
          deliveryType,
          deliveryDate,
          timeSlot,
          address,
          locale,
          currency: currency.toLowerCase() === 'usd' ? 'USD' : 'RON',
        }),
      })
      
      const confirmData = await confirmResponse.json()
      
      if (confirmData.status === 'failed') {
        setPaymentStatus('failed')
        setPaymentError(confirmData.error || 'Payment failed')
        return
      }
      
      // Payment succeeded!
      setPaymentStatus('succeeded')
      setPaymentSuccess(true)
      
      // Update order state
      placeOrder(confirmData.orderId, confirmData.orderNumber)
      
      // Clear cart and delivery after successful payment
      clearCart()
      clearDelivery()
      
      // Redirect to confirmation after brief delay (for success animation)
      setTimeout(() => {
        resetCheckout()
        router.push(`/checkout/confirmation?orderId=${confirmData.orderId}&orderNumber=${confirmData.orderNumber}`)
      }, 1500)
      
    } catch (error) {
      console.error('Payment error:', error)
      setPaymentStatus('failed')
      setPaymentError(error instanceof Error ? error.message : 'An unexpected error occurred')
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 pb-32 lg:pb-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <Button asChild variant="ghost" size="icon">
          <Link href="/cart">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {t('title')}
          </h1>
        </div>
      </div>

      {/* Step Indicator */}
      <StepIndicator currentStep={currentStep} />

      {/* Delivery Step */}
      {currentStep === 'delivery' && (
        <>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Step 1: Delivery Type */}
              <section id="delivery-type">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    1
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {t('delivery.deliveryType')}
                  </h2>
                </div>
                <DeliveryTypeSelector
                  selected={deliveryType}
                  subtotal={totalPrice}
                  onSelect={setDeliveryType}
                />
                {attemptedSubmit && !deliveryType && (
                  <p className="text-sm text-destructive mt-2">
                    {t('delivery.selectDeliveryType')}
                  </p>
                )}
              </section>

              {/* Step 2: Delivery Date */}
              <section id="delivery-date">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    2
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {t('delivery.deliveryDate')}
                  </h2>
                </div>
                {deliveryType ? (
                  <>
                    <DatePicker
                      deliveryType={deliveryType}
                      selected={deliveryDate}
                      onSelect={setDeliveryDate}
                    />
                    {attemptedSubmit && !deliveryDate && (
                      <p className="text-sm text-destructive mt-2">
                        {t('delivery.selectDeliveryDate')}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="p-8 text-center border border-dashed border-border rounded-lg">
                    <p className="text-muted-foreground">
                      {t('delivery.selectDeliveryTypeFirst')}
                    </p>
                  </div>
                )}
              </section>

              {/* Step 3: Time Slot */}
              <section id="time-slot">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    3
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {t('delivery.timeSlot')}
                  </h2>
                </div>
                {deliveryDate ? (
                  <>
                    <TimeSlotSelector
                      selected={timeSlot}
                      onSelect={setTimeSlot}
                    />
                    {attemptedSubmit && !timeSlot && (
                      <p className="text-sm text-destructive mt-2">
                        {t('delivery.selectTimeSlot')}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="p-8 text-center border border-dashed border-border rounded-lg">
                    <p className="text-muted-foreground">
                      {t('delivery.selectDeliveryDateFirst')}
                    </p>
                  </div>
                )}
              </section>

              {/* Step 4: Delivery Address */}
              <section id="address-form">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    4
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {t('delivery.deliveryAddress')}
                  </h2>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <AddressForm
                    address={address}
                    onChange={setAddress}
                    errors={addressErrors}
                  />
                </div>
              </section>

              {/* Continue Button - Desktop */}
              <div className="hidden lg:block pt-4">
                <Button
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleContinueToReview}
                >
                  {t('continueToReview')}
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Sidebar - Order Summary */}
            <div className="hidden lg:block">
              <DeliverySummary
                deliveryType={deliveryType}
                deliveryDate={deliveryDate}
                timeSlot={timeSlot}
                address={address}
                subtotal={totalPrice}
              />
            </div>
          </div>

          {/* Mobile Sticky Footer */}
          <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 lg:hidden z-40">
            <div className="container mx-auto flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">{t('total')}</p>
                <p className="text-lg font-semibold text-foreground">
                  {formatPrice(total, currency)}
                </p>
              </div>
              <Button size="lg" onClick={handleContinueToReview}>
                {t('continue')}
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Review Step */}
      {currentStep === 'review' && (
        <ReviewStep onBack={handleBackToDelivery} onContinue={handleContinueToPayment} />
      )}

      {/* Payment Step */}
      {currentStep === 'payment' && (
        <div className="space-y-8">
          {/* Back button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToReview}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t('payment.backToReview')}
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-6">{t('payment.paymentDetails')}</h2>
                <PaymentForm
                  amount={total}
                  onSubmit={handlePayment}
                  error={paymentError}
                  success={paymentSuccess}
                />
              </div>
            </div>

            {/* Compact Order Summary */}
            <div className="lg:sticky lg:top-24 h-fit">
              <OrderReviewCompact
                items={items}
                subtotal={totalPrice}
                deliveryFee={deliveryFee}
                total={total}
                deliveryType={deliveryType}
                deliveryDate={deliveryDate}
                timeSlot={timeSlot}
                address={address}
                onEditItems={() => router.push('/cart')}
                onEditDelivery={handleBackToDelivery}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
