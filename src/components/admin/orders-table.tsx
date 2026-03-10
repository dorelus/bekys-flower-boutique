'use client'

import { Link } from '@/i18n/navigation'
import { ArrowUpDown, Eye } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { StatusUpdate } from './status-update'
import { formatPrice } from '@/lib/format'
import type { AdminOrder } from '@/server/data/admin'
import type { OrderStatus } from '@/types/order'

type OrdersTableProps = {
  orders: AdminOrder[]
  sortBy: string
  onSortChange: (sort: 'date-asc' | 'date-desc' | 'total-asc' | 'total-desc') => void
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void
}

export function OrdersTable({
  orders,
  sortBy,
  onSortChange,
  onStatusChange,
}: OrdersTableProps) {
  const t = useTranslations('admin')

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const toggleDateSort = () => {
    onSortChange(sortBy === 'date-desc' ? 'date-asc' : 'date-desc')
  }

  const toggleTotalSort = () => {
    onSortChange(sortBy === 'total-desc' ? 'total-asc' : 'total-desc')
  }

  if (orders.length === 0) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-12 text-center">
        <p className="text-slate-400">{t('ordersPage.noOrders')}</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800/80">
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                {t('ordersTable.order')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                {t('ordersTable.customer')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                <button
                  onClick={toggleDateSort}
                  className="flex items-center gap-1 hover:text-slate-200 transition-colors"
                >
                  {t('ordersTable.date')}
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                {t('ordersTable.status')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                {t('ordersTable.items')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                <button
                  onClick={toggleTotalSort}
                  className="flex items-center gap-1 hover:text-slate-200 transition-colors"
                >
                  {t('ordersTable.total')}
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                {t('ordersTable.actions')}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-slate-700/30 transition-colors"
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="text-sm font-medium text-blue-400 hover:text-blue-300"
                  >
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="px-4 py-4">
                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-slate-400">{order.customerEmail}</p>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div>
                    <p className="text-sm text-slate-200">{formatDate(order.createdAt)}</p>
                    <p className="text-xs text-slate-400">{formatTime(order.createdAt)}</p>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <StatusBadge status={order.status} size="sm" />
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <p className="text-sm text-slate-200">
                    {t('ordersTable.itemCount', { count: order.items.reduce((sum, item) => sum + item.quantity, 0) })}
                  </p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <p className="text-sm font-medium text-slate-200">
                    {formatPrice(order.total)}
                  </p>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <StatusUpdate
                      currentStatus={order.status}
                      onStatusChange={(newStatus) => onStatusChange(order.id, newStatus)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                    >
                      <Link href={`/admin/orders/${order.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
