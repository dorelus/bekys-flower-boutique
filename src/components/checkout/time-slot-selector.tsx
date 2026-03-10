'use client'

import { useTranslations } from 'next-intl'
import { Check, Clock } from 'lucide-react'
import type { TimeSlot } from '@/types/delivery'
import { TIME_SLOTS } from '@/server/data/delivery'
import { cn } from '@/lib/utils'

type TimeSlotSelectorProps = {
  selected: TimeSlot | null
  onSelect: (slot: TimeSlot) => void
}

export function TimeSlotSelector({ selected, onSelect }: TimeSlotSelectorProps) {
  const t = useTranslations('checkout')

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {TIME_SLOTS.map((slot) => {
        const isSelected = selected === slot.id

        return (
          <button
            key={slot.id}
            type="button"
            onClick={() => onSelect(slot.id)}
            className={cn(
              'p-4 rounded-lg border-2 transition-all text-center',
              isSelected
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            )}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold text-foreground">{t(`timeSlots.${slot.id}`)}</span>
                {isSelected && (
                  <Check className="h-4 w-4 text-primary" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {t(`timeSlots.${slot.id}Desc`)}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
