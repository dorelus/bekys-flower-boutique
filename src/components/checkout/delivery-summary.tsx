'use client'

import { useTranslations } from 'next-intl'
import { Truck, Calendar, Clock, MapPin } from 'lucide-react'
import type { DeliveryType, TimeSlot, DeliveryAddress } from '@/types/delivery'
import {
  getDeliveryOption,
  getTimeSlotOption,
  parseISODate,
  formatDeliveryDate,
  getDeliveryPrice,
  FREE_DELIVERY_THRESHOLD,
} from '@/server/data/delivery'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type DeliverySummaryProps = {
  deliveryType: DeliveryType | null
  deliveryDate: string | null
  timeSlot: TimeSlot | null
  address: DeliveryAddress
  subtotal: number
}

const deliveryNameKeys: Record<DeliveryType, string> = {
  standard: 'delivery.standardDelivery',
  express: 'delivery.expressDelivery',
  'same-day': 'delivery.sameDayDelivery',
}

const deliveryDescKeys: Record<DeliveryType, string> = {
  standard: 'delivery.standardDesc',
  express: 'delivery.expressDesc',
  'same-day': 'delivery.sameDayDesc',
}

export function DeliverySummary({
  deliveryType,
  deliveryDate,
  timeSlot,
  address,
  subtotal,
}: DeliverySummaryProps) {
  const t = useTranslations('checkout')
  const { currency } = useHydratedCurrency()
  const deliveryOption = deliveryType ? getDeliveryOption(deliveryType) : null
  const timeSlotOption = timeSlot ? getTimeSlotOption(timeSlot) : null
  const deliveryFee = deliveryType ? getDeliveryPrice(deliveryType, subtotal) : 0
  const total = subtotal + deliveryFee

  const hasAddress = address.recipientName || address.street

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Truck className="h-5 w-5 text-primary" />
          {t('summary.orderSummary')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Delivery Type */}
        {deliveryOption && deliveryType && (
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <span className="text-xl">{deliveryOption.emoji}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{t(deliveryNameKeys[deliveryType])}</p>
              <p className="text-sm text-muted-foreground">{t(deliveryDescKeys[deliveryType])}</p>
            </div>
          </div>
        )}

        {/* Delivery Date */}
        {deliveryDate && (
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">
              {formatDeliveryDate(parseISODate(deliveryDate))}
            </span>
          </div>
        )}

        {/* Time Slot */}
        {timeSlotOption && timeSlot && (
          <div className="flex items-center gap-3 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">
              {t(`timeSlots.${timeSlot}`)} ({t(`timeSlots.${timeSlot}Desc`)})
            </span>
          </div>
        )}

        {/* Delivery Address */}
        {hasAddress && (
          <div className="flex items-start gap-3 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div className="text-foreground">
              {address.recipientName && <p className="font-medium">{address.recipientName}</p>}
              {address.street && <p>{address.street}</p>}
              {address.apt && <p>{address.apt}</p>}
              {(address.city || address.state || address.zip) && (
                <p>
                  {[address.city, address.state].filter(Boolean).join(', ')}
                  {address.zip && ` ${address.zip}`}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Price Breakdown */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{t('summary.subtotal')}</span>
            <span className="text-foreground">{formatPrice(subtotal, currency)}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{t('summary.delivery')}</span>
            {deliveryType ? (
              <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : 'text-foreground'}>
                {deliveryFee === 0 ? t('summary.free') : formatPrice(deliveryFee, currency)}
              </span>
            ) : (
              <span className="text-muted-foreground italic">{t('summary.selectDelivery')}</span>
            )}
          </div>

          {/* Free delivery hint */}
          {deliveryType === 'standard' && subtotal < FREE_DELIVERY_THRESHOLD && (
            <p className="text-xs text-muted-foreground">
              {t('summary.freeDeliveryHint', { amount: formatPrice(FREE_DELIVERY_THRESHOLD - subtotal, currency) })}
            </p>
          )}

          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between text-base font-semibold">
              <span className="text-foreground">{t('summary.total')}</span>
              <span className="text-foreground">{formatPrice(total, currency)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
