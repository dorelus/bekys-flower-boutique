'use client'

import { useTranslations } from 'next-intl'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { OrderStatus } from '@/types/order'
import { getAllowedStatusTransitions } from '@/server/data/admin'

type StatusUpdateProps = {
  currentStatus: OrderStatus
  onStatusChange: (newStatus: OrderStatus) => void
  disabled?: boolean
}

export function StatusUpdate({
  currentStatus,
  onStatusChange,
  disabled = false,
}: StatusUpdateProps) {
  const t = useTranslations('orders')
  const tAdmin = useTranslations('admin')
  const allowedTransitions = getAllowedStatusTransitions(currentStatus)

  // If no transitions allowed, just show the current status as text
  if (allowedTransitions.length === 0) {
    return (
      <div className="text-sm text-slate-400">
        {tAdmin('statusUpdate.updateStatus')}: <span className="font-medium text-slate-200">{t(`status.${currentStatus}`)}</span>
        <span className="text-xs ml-2">({tAdmin('statusUpdate.finalStatus')})</span>
      </div>
    )
  }

  return (
    <Select
      value={currentStatus}
      onValueChange={(value) => onStatusChange(value as OrderStatus)}
      disabled={disabled}
    >
      <SelectTrigger className="w-[200px] bg-slate-800 border-slate-600 text-slate-200">
        <SelectValue placeholder={tAdmin('statusUpdate.selectStatus')} />
      </SelectTrigger>
      <SelectContent className="bg-slate-800 border-slate-600">
        <SelectItem
          value={currentStatus}
          className="text-slate-200 focus:bg-slate-700 focus:text-white"
        >
          {t(`status.${currentStatus}`)} ({tAdmin('statusUpdate.current')})
        </SelectItem>
        {allowedTransitions.map((status) => (
          <SelectItem
            key={status}
            value={status}
            className="text-slate-200 focus:bg-slate-700 focus:text-white"
          >
            {t(`status.${status}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
