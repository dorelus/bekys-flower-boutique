'use client'

import { useState } from 'react'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Truck,
  Calendar,
  Clock,
  CreditCard,
  Package,
  FileText,
  Pencil,
  AlertCircle,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StatusBadge } from './status-badge'
import { StatusUpdate } from './status-update'
import { formatPrice } from '@/lib/format'
import type { AdminOrder } from '@/server/data/admin'
import type { OrderStatus } from '@/types/order'

type OrderDetailProps = {
  order: AdminOrder
  onStatusChange: (newStatus: OrderStatus) => void
  onCancelOrder: () => void
}

export function OrderDetail({ order, onStatusChange, onCancelOrder }: OrderDetailProps) {
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const t = useTranslations('admin')

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const timeSlotLabels: Record<string, string> = {
    morning: '9:00 AM - 12:00 PM',
    afternoon: '12:00 PM - 5:00 PM',
    evening: '5:00 PM - 8:00 PM',
  }

  const deliveryTypeLabels: Record<string, string> = {
    standard: t('deliverySettings.standard'),
    express: t('deliverySettings.express'),
    'same-day': t('deliverySettings.sameDay'),
  }

  const canCancel = order.status !== 'delivered' && order.status !== 'cancelled'

  return (
    <div className="space-y-6">
      {/* Order Header */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">{order.orderNumber}</h2>
            <p className="text-sm text-slate-400">
              {t('orderDetail.orderPlaced')} {formatDateTime(order.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <StatusUpdate
              currentStatus={order.status}
              onStatusChange={onStatusChange}
            />
            {canCancel && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setCancelDialogOpen(true)}
              >
                {t('orderDetail.cancelOrder')}
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Customer Info */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-slate-400" />
            {t('orderDetail.customerInfo')}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <User className="h-4 w-4 text-slate-500" />
              <span className="text-slate-200">{order.customerName}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-slate-500" />
              <a
                href={`mailto:${order.customerEmail}`}
                className="text-blue-400 hover:text-blue-300"
              >
                {order.customerEmail}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-slate-500" />
              <a
                href={`tel:${order.phone}`}
                className="text-blue-400 hover:text-blue-300"
              >
                {order.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-slate-400" />
            {t('orderDetail.deliveryDetails')}
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-slate-500 mt-0.5" />
              <div>
                <p className="text-slate-200 font-medium">
                  {order.address.recipientName}
                </p>
                <p className="text-slate-400 text-sm">
                  {order.address.street}
                  {order.address.apt && `, ${order.address.apt}`}
                </p>
                <p className="text-slate-400 text-sm">
                  {order.address.city}, {order.address.state} {order.address.zip}
                </p>
                {order.address.instructions && (
                  <p className="text-slate-500 text-sm mt-1 italic">
                    {t('orderDetail.note')}: {order.address.instructions}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-slate-500" />
              <span className="text-slate-200">{formatDate(order.deliveryDate)}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-slate-500" />
              <span className="text-slate-200">
                {timeSlotLabels[order.timeSlot] || order.timeSlot}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-700">
              <span className="text-xs text-slate-400 uppercase tracking-wide">
                {deliveryTypeLabels[order.deliveryType] || order.deliveryType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Package className="h-5 w-5 text-slate-400" />
          {t('orderDetail.orderItems')}
        </h3>
        <div className="space-y-4">
          {order.items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-3 border-b border-slate-700 last:border-0"
            >
              <div>
                <p className="text-slate-200 font-medium">{item.name}</p>
                <p className="text-sm text-slate-400">
                  {t('orderDetail.qty', { qty: item.quantity })} × {formatPrice(item.unitPrice)}
                </p>
              </div>
              <p className="text-slate-200 font-medium">{formatPrice(item.total)}</p>
            </div>
          ))}

          {/* Bouquet Details */}
          {order.bouquetDetails && (
            <div className="pt-4 border-t border-slate-600">
              <p className="text-sm text-slate-400 mb-2">
                {order.bouquetDetails.type === 'preset' ? t('orderDetail.presetBouquet') : t('orderDetail.customBouquet')}
                {order.bouquetDetails.presetName && `: ${order.bouquetDetails.presetName}`}
              </p>
              {order.bouquetDetails.flowers && order.bouquetDetails.flowers.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {order.bouquetDetails.flowers.map((flower, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300"
                    >
                      {flower.quantity}× {flower.name} ({flower.color})
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Note */}
          {order.noteText && (
            <div className="pt-4 border-t border-slate-600">
              <div className="flex items-start gap-2">
                {order.noteType === 'handwritten' ? (
                  <Pencil className="h-4 w-4 text-slate-500 mt-0.5" />
                ) : (
                  <FileText className="h-4 w-4 text-slate-500 mt-0.5" />
                )}
                <div>
                  <p className="text-xs text-slate-400 mb-1">
                    {order.noteType === 'handwritten' ? t('orderDetail.handwrittenNote') : t('orderDetail.typedNote')}
                  </p>
                  <p className="text-slate-200 italic">&quot;{order.noteText}&quot;</p>
                </div>
              </div>
            </div>
          )}

          {/* Packaging */}
          {order.packagingType && (
            <div className="pt-4 border-t border-slate-600">
              <p className="text-sm text-slate-400">
                {t('orderDetail.packaging')}: <span className="text-slate-200 capitalize">{order.packagingType}</span>
              </p>
            </div>
          )}

          {/* Totals */}
          <div className="pt-4 border-t border-slate-600 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t('orderDetail.subtotal')}</span>
              <span className="text-slate-200">{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{t('orderDetail.delivery')}</span>
              <span className="text-slate-200">
                {order.deliveryFee > 0 ? formatPrice(order.deliveryFee) : t('orderDetail.free')}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-slate-600">
              <span className="text-white">{t('orderDetail.total')}</span>
              <span className="text-white">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Info */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-slate-400" />
          {t('orderDetail.paymentInfo')}
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-200">{formatPrice(order.total)}</p>
            <p className="text-sm text-slate-400">{t('orderDetail.viaCreditCard')}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              order.paymentStatus === 'paid'
                ? 'bg-green-900/30 text-green-200'
                : order.paymentStatus === 'refunded'
                ? 'bg-yellow-900/30 text-yellow-200'
                : 'bg-red-900/30 text-red-200'
            }`}
          >
            {t(`orderDetail.paymentStatus.${order.paymentStatus}`)}
          </span>
        </div>
      </div>

      {/* Status History Timeline */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">{t('orderDetail.statusHistory')}</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700" />
          <div className="space-y-6">
            {order.statusHistory.map((history, index) => (
              <div key={index} className="relative pl-10">
                <div
                  className={`absolute left-2 w-4 h-4 rounded-full border-2 ${
                    index === order.statusHistory.length - 1
                      ? 'bg-blue-500 border-blue-400'
                      : 'bg-slate-700 border-slate-600'
                  }`}
                />
                <div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={history.status} size="sm" />
                    <span className="text-sm text-slate-400">
                      {formatDateTime(history.timestamp)}
                    </span>
                  </div>
                  {history.note && (
                    <p className="text-sm text-slate-400 mt-1">{history.note}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cancel Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-400" />
              {t('orderDetail.cancelOrder')}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {t('orderDetail.cancelConfirm', { orderNumber: order.orderNumber })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setCancelDialogOpen(false)}
              className="border-slate-600 text-slate-200 hover:bg-slate-700"
            >
              {t('orderDetail.keepOrder')}
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onCancelOrder()
                setCancelDialogOpen(false)
              }}
            >
              {t('orderDetail.cancelOrder')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
