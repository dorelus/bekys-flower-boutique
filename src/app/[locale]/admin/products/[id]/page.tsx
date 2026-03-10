'use client'

import { useParams } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { ArrowLeft } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { FlowerForm } from '@/components/admin'
import { useTranslations } from 'next-intl'

export default function EditFlowerPage() {
  const t = useTranslations('admin.flowerForm')
  const tProducts = useTranslations('admin.productsPage')
  const params = useParams()
  const flowerId = params.id as string
  const { flowers } = useAdminStore()
  
  const flower = flowers.find((f) => f.id === flowerId)

  if (!flower) {
    return (
      <div className="space-y-6">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToProducts')}
        </Link>
        <div className="text-center py-12">
          <p className="text-slate-400">{tProducts('flowerNotFound')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('backToProducts')}
      </Link>

      <div className="max-w-2xl">
        <FlowerForm flower={flower} mode="edit" />
      </div>
    </div>
  )
}
