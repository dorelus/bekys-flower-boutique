'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { ArrowLeft, ChevronRight, Mail, MapPin, Calendar, Clock, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactForm } from './contact-form'
import { useHydratedCart } from '@/stores/cart-store'
import { useDeliveryStore } from '@/stores/delivery-store'
import { useCheckoutStore } from '@/stores/checkout-store'
import type { DeliveryType, TimeSlot } from '@/types/delivery'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

type ReviewStepProps = {
  onBack: () => void
  onContinue: () => void
}

export function ReviewStep({ onBack, onContinue }: ReviewStepProps) {
  const t = useTranslations('checkout')
  const { data: session } = useSession()
  const { items, totalPrice } = useHydratedCart()
  const { currency } = useHydratedCurrency()
  
  const deliveryType = useDeliveryStore((state) => state.deliveryType)
  const deliveryDate = useDeliveryStore((state) => state.deliveryDate)
  const timeSlot = useDeliveryStore((state) => state.timeSlot)
  const address = useDeliveryStore((state) => state.address)
  const getDeliveryFee = useDeliveryStore((state) => state.getDeliveryFee)
  
  const guestEmail = useCheckoutStore((state) => state.guestEmail)
  const setGuestEmail = useCheckoutStore((state) => state.setGuestEmail)
  
  const [emailError, setEmailError] = useState('')

  const deliveryFee = getDeliveryFee(totalPrice)
  const total = totalPrice + deliveryFee

  const deliveryTypeLabels: Record<DeliveryType, string> = {
    standard: t('delivery.standardDelivery'),
    express: t('delivery.expressDelivery'),
    'same-day': t('delivery.sameDayDelivery'),
  }

  const timeSlotLabels: Record<TimeSlot, string> = {
    morning: t('timeSlots.morningRange'),
    afternoon: t('timeSlots.afternoonRange'),
    evening: t('timeSlots.eveningRange'),
  }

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
      setEmailError(t('contact.emailRequired'))
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailError(t('contact.emailInvalid'))
      return false
    }
    setEmailError('')
    return true
  }

  const handleContinueToPayment = () => {
    // Validate email for guests
    if (!session?.user && !validateEmail(guestEmail)) {
      return
    }

    onContinue()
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
        {t('review.backToDelivery')}
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <section className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">{t('review.contactInformation')}</h2>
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
              />
            )}
          </section>

          {/* Delivery Details */}
          <section className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">{t('review.deliveryDetails')}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t('review.date')}</p>
                    <p className="font-medium">{formatDate(deliveryDate)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">{t('review.time')}</p>
                    <p className="font-medium">
                      {timeSlot ? timeSlotLabels[timeSlot] : ''}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-1">{t('review.deliveringTo')}</p>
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
              <h2 className="text-lg font-semibold">{t('review.orderItems')}</h2>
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
                      {t('review.qty', { qty: item.quantity })} × {formatPrice(item.unitPrice, currency)}
                    </p>
                  </div>
                  <p className="font-medium">
                    {formatPrice(item.unitPrice * item.quantity, currency)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar - Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold">{t('review.orderSummary')}</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t('review.subtotal')} ({t('review.itemCount', { count: items.length })})
                </span>
                <span>{formatPrice(totalPrice, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {deliveryType ? deliveryTypeLabels[deliveryType] : t('review.delivery')}
                </span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-green-600">{t('delivery.free')}</span>
                  ) : (
                    formatPrice(deliveryFee, currency)
                  )}
                </span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <div className="flex justify-between text-lg font-semibold">
                <span>{t('review.total')}</span>
                <span>{formatPrice(total, currency)}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full"
              onClick={handleContinueToPayment}
            >
              {t('review.continueToPayment')}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              {t('review.paymentNote')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
