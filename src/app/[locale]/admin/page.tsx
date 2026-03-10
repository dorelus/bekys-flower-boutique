'use client'

import { Link } from '@/i18n/navigation'
import {
  ShoppingCart,
  DollarSign,
  Clock,
  Flower2,
  ArrowRight,
  Eye,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatsCard, StatusBadge } from '@/components/admin'
import { getDashboardStats, getRecentOrders } from '@/server/data/admin'
import { formatPrice } from '@/lib/format'
import { useTranslations } from 'next-intl'

export default function AdminDashboardPage() {
  const t = useTranslations('admin.dashboardPage')
  const stats = getDashboardStats()
  const recentOrders = getRecentOrders(10)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">{t('title')}</h1>
        <p className="text-slate-400 mt-1">
          {t('subtitle')}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label={t('todaysOrders')}
          value={stats.todayOrders}
          icon={ShoppingCart}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          label={t('revenueThisWeek')}
          value={formatPrice(stats.weekRevenue)}
          icon={DollarSign}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          label={t('pendingOrders')}
          value={stats.pendingOrders}
          icon={Clock}
        />
        <StatsCard
          label={t('totalProducts')}
          value={stats.totalProducts}
          icon={Flower2}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/admin/orders"
          className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:bg-slate-800/70 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">{t('viewAllOrdersAction')}</h3>
              <p className="text-slate-400 text-sm mt-1">
                {t('viewAllOrdersDesc')}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
          </div>
        </Link>
        <Link
          href="/admin/products"
          className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:bg-slate-800/70 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">{t('manageProducts')}</h3>
              <p className="text-slate-400 text-sm mt-1">
                {t('manageProductsDesc')}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-500 group-hover:text-white transition-colors" />
          </div>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">{t('recentOrders')}</h2>
            <Button variant="ghost" size="sm" asChild className="text-slate-400 hover:text-white">
              <Link href="/admin/orders">{t('viewAll')}</Link>
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('order')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('customer')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('date')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('status')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('total')}
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">
                  {t('action')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-slate-200">{order.customerName}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-slate-200">{formatDate(order.createdAt)}</p>
                    <p className="text-xs text-slate-400">{formatTime(order.createdAt)}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={order.status} size="sm" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-slate-200">{formatPrice(order.total)}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-slate-400 hover:text-white"
                    >
                      <Link href={`/admin/orders/${order.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
