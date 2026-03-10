'use client'

import { useState, useMemo } from 'react'
import { Search, Filter } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { OrdersTable } from '@/components/admin'
import {
  getAllAdminOrders,
  sortOrders,
  type AdminOrder,
} from '@/server/data/admin'
import type { OrderStatus } from '@/types/order'
import { useTranslations } from 'next-intl'

type SortOption = 'date-asc' | 'date-desc' | 'total-asc' | 'total-desc'
type DateRangeOption = 'all' | 'today' | 'this-week' | 'this-month'

export default function AdminOrdersPage() {
  const t = useTranslations('admin.ordersPage')
  const tStatus = useTranslations('orders.status')
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
  const [dateFilter, setDateFilter] = useState<DateRangeOption>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('date-desc')

  // In-memory order state for status updates (mock - resets on page refresh)
  const [orders, setOrders] = useState<AdminOrder[]>(() => getAllAdminOrders())

  // Filter and sort orders
  const filteredOrders = useMemo(() => {
    let result = [...orders]

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((order) => order.status === statusFilter)
    }

    // Date filter
    if (dateFilter !== 'all') {
      // Use mock "today" for consistent demo data
      const mockToday = new Date('2024-02-14')

      result = result.filter((order) => {
        const orderDate = new Date(order.createdAt)
        switch (dateFilter) {
          case 'today':
            return (
              orderDate.toDateString() === mockToday.toDateString()
            )
          case 'this-week': {
            const weekStart = new Date('2024-02-11') // Mock week start
            return orderDate >= weekStart
          }
          case 'this-month': {
            const monthStart = new Date('2024-02-01') // Mock month start
            return orderDate >= monthStart
          }
          default:
            return true
        }
      })
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (order) =>
          order.orderNumber.toLowerCase().includes(query) ||
          order.customerEmail.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query)
      )
    }

    // Sort
    return sortOrders(result, sortBy)
  }, [orders, statusFilter, dateFilter, searchQuery, sortBy])

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: newStatus,
            statusHistory: [
              ...order.statusHistory,
              {
                status: newStatus,
                timestamp: new Date().toISOString(),
              },
            ],
          }
        }
        return order
      })
    )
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

      {/* Filters */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-900 border-slate-600 text-slate-200 placeholder:text-slate-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400" />
            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as OrderStatus | 'all')}
            >
              <SelectTrigger className="w-[180px] bg-slate-900 border-slate-600 text-slate-200">
                <SelectValue placeholder={t('filterByStatus')} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                <SelectItem value="all" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {t('allStatuses')}
                </SelectItem>
                <SelectItem value="pending" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('pending')}
                </SelectItem>
                <SelectItem value="confirmed" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('confirmed')}
                </SelectItem>
                <SelectItem value="preparing" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('preparing')}
                </SelectItem>
                <SelectItem value="out-for-delivery" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('out-for-delivery')}
                </SelectItem>
                <SelectItem value="delivered" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('delivered')}
                </SelectItem>
                <SelectItem value="cancelled" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                  {tStatus('cancelled')}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Filter */}
          <Select
            value={dateFilter}
            onValueChange={(value) => setDateFilter(value as DateRangeOption)}
          >
            <SelectTrigger className="w-[150px] bg-slate-900 border-slate-600 text-slate-200">
              <SelectValue placeholder={t('allTime')} />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="all" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                {t('allTime')}
              </SelectItem>
              <SelectItem value="today" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                {t('today')}
              </SelectItem>
              <SelectItem value="this-week" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                {t('thisWeek')}
              </SelectItem>
              <SelectItem value="this-month" className="text-slate-200 focus:bg-slate-700 focus:text-white">
                {t('thisMonth')}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-slate-400">
          {t('showingResults', { filtered: filteredOrders.length, total: orders.length })}
        </div>
      </div>

      {/* Orders Table */}
      <OrdersTable
        orders={filteredOrders}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}
