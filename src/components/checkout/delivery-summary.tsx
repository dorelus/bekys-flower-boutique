'use client'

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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type DeliverySummaryProps = {
  deliveryType: DeliveryType | null
  deliveryDate: string | null
  timeSlot: TimeSlot | null
  address: DeliveryAddress
  subtotal: number
}

export function DeliverySummary({
  deliveryType,
  deliveryDate,
  timeSlot,
  address,
  subtotal,
}: DeliverySummaryProps) {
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
          Order Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Delivery Type */}
        {deliveryOption && (
          <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
            <span className="text-xl">{deliveryOption.emoji}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{deliveryOption.name}</p>
              <p className="text-sm text-muted-foreground">{deliveryOption.description}</p>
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
        {timeSlotOption && (
          <div className="flex items-center gap-3 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-foreground">
              {timeSlotOption.name} ({timeSlotOption.description})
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
            <span className="text-muted-foreground">Subtotal</span>
            <span className="text-foreground">{formatPrice(subtotal)}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            {deliveryType ? (
              <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : 'text-foreground'}>
                {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
              </span>
            ) : (
              <span className="text-muted-foreground italic">Select delivery</span>
            )}
          </div>

          {/* Free delivery hint */}
          {deliveryType === 'standard' && subtotal < FREE_DELIVERY_THRESHOLD && (
            <p className="text-xs text-muted-foreground">
              Add {formatPrice(FREE_DELIVERY_THRESHOLD - subtotal)} more for free standard delivery
            </p>
          )}

          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between text-base font-semibold">
              <span className="text-foreground">Total</span>
              <span className="text-foreground">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
