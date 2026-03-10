'use client'

import { useState, use } from 'react'
import { Link } from '@/i18n/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OrderDetail } from '@/components/admin'
import { getAdminOrderById, type AdminOrder } from '@/server/data/admin'
import type { OrderStatus } from '@/types/order'
import { useTranslations } from 'next-intl'

type PageProps = {
  params: Promise<{ id: string }>
}

export default function AdminOrderDetailPage({ params }: PageProps) {
  const t = useTranslations('admin.orderDetail')
  const resolvedParams = use(params)

  // Get initial order data
  const initialOrder = getAdminOrderById(resolvedParams.id)

  // Local state for order (mock - resets on refresh)
  const [order, setOrder] = useState<AdminOrder | undefined>(initialOrder)

  if (!order) {
    return (
      <div className="space-y-6">
        <Button
          variant="ghost"
          asChild
          className="text-slate-400 hover:text-white"
        >
          <Link href="/admin/orders">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t('backToOrders')}
          </Link>
        </Button>
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-12 text-center">
          <p className="text-slate-400">{t('notFound')}</p>
        </div>
      </div>
    )
  }

  const handleStatusChange = (newStatus: OrderStatus) => {
    setOrder((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        status: newStatus,
        statusHistory: [
          ...prev.statusHistory,
          {
            status: newStatus,
            timestamp: new Date().toISOString(),
          },
        ],
      }
    })
  }

  const handleCancelOrder = () => {
    setOrder((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        status: 'cancelled' as OrderStatus,
        statusHistory: [
          ...prev.statusHistory,
          {
            status: 'cancelled' as OrderStatus,
            timestamp: new Date().toISOString(),
            note: 'Order cancelled by admin',
          },
        ],
        paymentStatus: 'refunded',
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button
        variant="ghost"
        asChild
        className="text-slate-400 hover:text-white hover:bg-slate-800"
      >
        <Link href="/admin/orders">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t('backToOrders')}
        </Link>
      </Button>

      {/* Order Detail */}
      <OrderDetail
        order={order}
        onStatusChange={handleStatusChange}
        onCancelOrder={handleCancelOrder}
      />
    </div>
  )
}
