'use client'

import { useTranslations } from 'next-intl'
import { Pencil, Package, Truck, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'
import type { DeliveryType, TimeSlot, DeliveryAddress } from '@/types/delivery'
import type { CartItem } from '@/types/cart'

type OrderReviewCompactProps = {
  items: CartItem[]
  subtotal: number
  deliveryFee: number
  total: number
  deliveryType: DeliveryType | null
  deliveryDate: string | null
  timeSlot: TimeSlot | null
  address: DeliveryAddress
  onEditItems?: () => void
  onEditDelivery?: () => void
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return ''
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function OrderReviewCompact({
  items,
  subtotal,
  deliveryFee,
  total,
  deliveryType,
  deliveryDate,
  timeSlot,
  address,
  onEditItems,
  onEditDelivery,
}: OrderReviewCompactProps) {
  const t = useTranslations('checkout')
  const { currency } = useHydratedCurrency()
  const itemCount = items.reduce((count, item) => count + item.quantity, 0)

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
  
  return (
    <div className="bg-card border border-border rounded-lg divide-y divide-border">
      {/* Order Items */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium text-sm">
              {t('compact.items', { count: itemCount })}
            </h3>
          </div>
          {onEditItems && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onEditItems}
              className="h-7 text-xs"
            >
              <Pencil className="h-3 w-3 mr-1" />
              {t('compact.edit')}
            </Button>
          )}
        </div>
        
        <ul className="space-y-2">
            {items.slice(0, 3).map((item) => (
              <li key={item.id} className="flex justify-between text-sm">
                <span className="text-muted-foreground truncate pr-4">
                  {item.quantity}x {item.name}
                </span>
                <span className="flex-shrink-0">
                  {formatPrice(item.unitPrice * item.quantity, currency)}
                </span>
              </li>
            ))}
          {items.length > 3 && (
            <li className="text-sm text-muted-foreground">
              {t('compact.moreItems', { count: items.length - 3 })}
            </li>
          )}
        </ul>
      </div>
      
      {/* Delivery Info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium text-sm">{t('compact.delivery')}</h3>
          </div>
          {onEditDelivery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onEditDelivery}
              className="h-7 text-xs"
            >
              <Pencil className="h-3 w-3 mr-1" />
              {t('compact.edit')}
            </Button>
          )}
        </div>
        
        <div className="space-y-1 text-sm">
          <p className="text-muted-foreground">
            {deliveryType ? deliveryTypeLabels[deliveryType] : t('compact.notSelected')}
          </p>
          {deliveryDate && (
            <p className="text-muted-foreground">
              {formatDate(deliveryDate)}
              {timeSlot && `, ${timeSlotLabels[timeSlot]}`}
            </p>
          )}
        </div>
      </div>
      
      {/* Delivery Address */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-medium text-sm">{t('compact.shippingTo')}</h3>
        </div>
        
        <div className="text-sm text-muted-foreground">
          <p>{address.recipientName}</p>
          <p>
            {address.street}
            {address.apt && `, ${address.apt}`}
          </p>
          <p>
            {address.city}, {address.state} {address.zip}
          </p>
        </div>
      </div>
      
      {/* Order Total */}
      <div className="p-4 bg-secondary/30">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t('compact.subtotal')}</span>
            <span>{formatPrice(subtotal, currency)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              {deliveryType ? deliveryTypeLabels[deliveryType] : t('compact.delivery')}
            </span>
            <span>
              {deliveryFee === 0 ? (
                <span className="text-green-600">{t('compact.free')}</span>
              ) : (
                formatPrice(deliveryFee, currency)
              )}
            </span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex justify-between text-lg font-semibold">
            <span>{t('compact.total')}</span>
            <span>{formatPrice(total, currency)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
