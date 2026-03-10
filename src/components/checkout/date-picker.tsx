'use client'

import { useState, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { DeliveryType } from '@/types/delivery'
import {
  isSunday,
  isBlockedDate,
  isDateAvailable,
  formatDateToISO,
} from '@/server/data/delivery'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

type DatePickerProps = {
  deliveryType: DeliveryType
  selected: string | null  // ISO date string
  onSelect: (date: string) => void
}

export function DatePicker({ deliveryType, selected, onSelect }: DatePickerProps) {
  const t = useTranslations('checkout')
  const daysOfWeek = t.raw('datePicker.daysShort') as string[]
  const months = t.raw('datePicker.months') as string[]

  const today = new Date()
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [viewYear, setViewYear] = useState(today.getFullYear())

  // Generate calendar days for the current view month
  const calendarDays = useMemo(() => {
    const days: (Date | null)[] = []
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1)
    const lastDayOfMonth = new Date(viewYear, viewMonth + 1, 0)
    
    // Add empty slots for days before the first day of month
    const startDay = firstDayOfMonth.getDay()
    for (let i = 0; i < startDay; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
      days.push(new Date(viewYear, viewMonth, day))
    }
    
    return days
  }, [viewMonth, viewYear])

  const goToPreviousMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear(viewYear - 1)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear(viewYear + 1)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  // Don't allow navigating to past months
  const canGoBack = viewYear > today.getFullYear() || 
    (viewYear === today.getFullYear() && viewMonth > today.getMonth())

  // Limit to 2 months ahead
  const maxMonth = today.getMonth() + 2
  const maxYear = today.getFullYear() + Math.floor(maxMonth / 12)
  const canGoForward = viewYear < maxYear || 
    (viewYear === maxYear && viewMonth < (maxMonth % 12))

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={goToPreviousMonth}
          disabled={!canGoBack}
          className="h-8 w-8"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h3 className="font-semibold text-foreground">
          {months[viewMonth]} {viewYear}
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={goToNextMonth}
          disabled={!canGoForward}
          className="h-8 w-8"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day, index) => (
          <div
            key={day}
            className={cn(
              'text-center text-xs font-medium py-1',
              index === 0 ? 'text-muted-foreground/50' : 'text-muted-foreground'
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />
          }

          const dateStr = formatDateToISO(date)
          const isSelected = selected === dateStr
          const isToday = formatDateToISO(today) === dateStr
          const isUnavailable = isSunday(date) || isBlockedDate(date) || !isDateAvailable(date, deliveryType)
          const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate())

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => !isUnavailable && !isPast && onSelect(dateStr)}
              disabled={isUnavailable || isPast}
              className={cn(
                'aspect-square rounded-md text-sm font-medium transition-all',
                'flex items-center justify-center',
                isSelected && 'bg-primary text-primary-foreground',
                !isSelected && isToday && 'border-2 border-primary',
                !isSelected && !isUnavailable && !isPast && 'hover:bg-primary/10',
                (isUnavailable || isPast) && 'text-muted-foreground/30 cursor-not-allowed',
                isSunday(date) && !isSelected && 'text-muted-foreground/30'
              )}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-3 border-t border-border flex flex-wrap gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded border-2 border-primary" />
          <span>{t('datePicker.today')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-primary" />
          <span>{t('datePicker.selected')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-muted-foreground/20" />
          <span>{t('datePicker.unavailable')}</span>
        </div>
      </div>
    </div>
  )
}
