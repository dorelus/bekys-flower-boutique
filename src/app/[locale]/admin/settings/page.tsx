'use client'

import { DeliverySettings } from '@/components/admin'
import { useTranslations } from 'next-intl'

export default function AdminSettingsPage() {
  const t = useTranslations('admin.settingsPage')
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">{t('title')}</h1>
        <p className="text-slate-400">{t('subtitle')}</p>
      </div>

      <DeliverySettings />
    </div>
  )
}
