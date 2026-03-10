'use client'

import { useTranslations } from 'next-intl'
import { Check } from 'lucide-react'
import type { DeliveryType } from '@/types/delivery'
import {
  DELIVERY_OPTIONS,
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  isSameDayAvailable,
  getDeliveryPrice,
} from '@/server/data/delivery'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

type DeliveryTypeSelectorProps = {
  selected: DeliveryType | null
  subtotal: number
  onSelect: (type: DeliveryType) => void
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

export function DeliveryTypeSelector({
  selected,
  subtotal,
  onSelect,
}: DeliveryTypeSelectorProps) {
  const t = useTranslations('checkout')
  const { currency } = useHydratedCurrency()
  const sameDayAvailable = isSameDayAvailable()

  return (
    <div className="space-y-3">
      {DELIVERY_OPTIONS.map((option) => {
        // Hide same-day if past cutoff
        if (option.id === 'same-day' && !sameDayAvailable) {
          return null
        }

        const isSelected = selected === option.id
        const price = getDeliveryPrice(option.id, subtotal)
        const isFreeStandard = option.id === 'standard' && subtotal >= FREE_DELIVERY_THRESHOLD

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className={cn(
              'w-full p-4 rounded-lg border-2 transition-all text-left',
              isSelected
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            )}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{option.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-foreground">{t(deliveryNameKeys[option.id])}</p>
                  {isSelected && (
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {t(deliveryDescKeys[option.id])}
                </p>
                {option.id === 'standard' && subtotal < FREE_DELIVERY_THRESHOLD && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('delivery.freeOnOrdersOver', { amount: formatPrice(FREE_DELIVERY_THRESHOLD, currency) })}
                  </p>
                )}
              </div>
              <div className="text-right flex-shrink-0">
                {isFreeStandard ? (
                  <div>
                    <span className="font-semibold text-green-600">{t('delivery.free')}</span>
                    <p className="text-xs text-muted-foreground line-through">
                      {formatPrice(STANDARD_DELIVERY_FEE, currency)}
                    </p>
                  </div>
                ) : (
                  <span className="font-semibold text-foreground">
                    {price === 0 ? t('delivery.free') : formatPrice(price, currency)}
                  </span>
                )}
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
