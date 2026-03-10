'use client'

import type { LucideIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

type StatsCardProps = {
  label: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatsCard({ label, value, icon: Icon, trend, className }: StatsCardProps) {
  const t = useTranslations('admin')
  
  return (
    <div
      className={cn(
        'bg-slate-800/50 border border-slate-700 rounded-lg p-6',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {trend && (
            <p
              className={cn(
                'text-xs mt-1',
                trend.isPositive ? 'text-green-400' : 'text-red-400'
              )}
            >
              {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%{' '}
              <span className="text-slate-500">{t('stats.vsLastWeek')}</span>
            </p>
          )}
        </div>
        <div className="p-3 bg-slate-700/50 rounded-lg">
          <Icon className="h-6 w-6 text-slate-300" />
        </div>
      </div>
    </div>
  )
}
