'use client'

import { useState } from 'react'
import { Plus, Trash2, Calendar } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function DeliverySettings() {
  const { deliverySettings, updateDeliverySettings, addBlockedDate, removeBlockedDate } = useAdminStore()
  
  const [newBlockedDate, setNewBlockedDate] = useState('')

  const handleAddBlockedDate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newBlockedDate) return
    addBlockedDate(newBlockedDate)
    setNewBlockedDate('')
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Same-Day Delivery */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Same-Day Delivery</CardTitle>
          <CardDescription className="text-slate-400">
            Configure same-day delivery availability and cutoff time
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Enable/Disable toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-slate-300">Enable Same-Day Delivery</label>
              <p className="text-xs text-slate-500">Allow customers to receive orders on the same day</p>
            </div>
            <button
              onClick={() => updateDeliverySettings({ sameDayEnabled: !deliverySettings.sameDayEnabled })}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                deliverySettings.sameDayEnabled ? 'bg-green-500' : 'bg-slate-600'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  deliverySettings.sameDayEnabled ? 'left-5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Cutoff hour */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Cutoff Hour (24h format)</label>
            <p className="text-xs text-slate-500">
              Orders must be placed before this hour to qualify for same-day delivery
            </p>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min="0"
                max="23"
                value={deliverySettings.sameDayCutoffHour}
                onChange={(e) => updateDeliverySettings({ sameDayCutoffHour: parseInt(e.target.value) || 12 })}
                className="w-24 bg-slate-900 border-slate-600 text-white text-center"
              />
              <span className="text-slate-400">:00</span>
              <span className="text-xs text-slate-500 ml-2">
                ({deliverySettings.sameDayCutoffHour > 12 
                  ? `${deliverySettings.sameDayCutoffHour - 12}:00 PM` 
                  : deliverySettings.sameDayCutoffHour === 12 
                    ? '12:00 PM'
                    : `${deliverySettings.sameDayCutoffHour}:00 AM`})
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Pricing */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Delivery Pricing</CardTitle>
          <CardDescription className="text-slate-400">
            Set delivery fees for each tier
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Free delivery threshold */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Free Standard Delivery Threshold</label>
            <p className="text-xs text-slate-500">
              Orders above this amount get free standard delivery
            </p>
            <div className="relative w-32">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <Input
                type="number"
                min="0"
                step="1"
                value={deliverySettings.freeDeliveryThreshold}
                onChange={(e) => updateDeliverySettings({ freeDeliveryThreshold: parseFloat(e.target.value) || 0 })}
                className="bg-slate-900 border-slate-600 text-white pl-7"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Standard */}
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📦</span>
                <span className="font-medium text-white">Standard</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">2-3 business days</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deliverySettings.standardDeliveryFee}
                  onChange={(e) => updateDeliverySettings({ standardDeliveryFee: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-800 border-slate-600 text-white pl-7"
                />
              </div>
            </div>

            {/* Express */}
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🚀</span>
                <span className="font-medium text-white">Express</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">Next business day</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deliverySettings.expressDeliveryFee}
                  onChange={(e) => updateDeliverySettings({ expressDeliveryFee: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-800 border-slate-600 text-white pl-7"
                />
              </div>
            </div>

            {/* Same-Day */}
            <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⚡</span>
                <span className="font-medium text-white">Same-Day</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">Today (before cutoff)</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deliverySettings.sameDayDeliveryFee}
                  onChange={(e) => updateDeliverySettings({ sameDayDeliveryFee: parseFloat(e.target.value) || 0 })}
                  className="bg-slate-800 border-slate-600 text-white pl-7"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Blocked Dates */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Blocked Dates</CardTitle>
          <CardDescription className="text-slate-400">
            Dates when delivery is not available (holidays, closures, etc.)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add new blocked date */}
          <form onSubmit={handleAddBlockedDate} className="flex gap-2">
            <div className="relative flex-1 max-w-xs">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="date"
                value={newBlockedDate}
                onChange={(e) => setNewBlockedDate(e.target.value)}
                className="bg-slate-900 border-slate-600 text-white pl-9"
              />
            </div>
            <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
              <Plus className="h-4 w-4 mr-2" />
              Block Date
            </Button>
          </form>

          {/* Blocked dates list */}
          <div className="space-y-2">
            {deliverySettings.blockedDates.map((date) => (
              <div
                key={date}
                className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <span className="text-white">{formatDate(date)}</span>
                  <span className="text-xs text-slate-500">({date})</span>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeBlockedDate(date)}
                  className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}

            {deliverySettings.blockedDates.length === 0 && (
              <p className="text-center text-slate-500 py-4">
                No blocked dates. All business days are available for delivery.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Note about persistence */}
      <p className="text-xs text-slate-500 text-center">
        Note: Changes are stored in-memory only and will reset on page refresh.
        Database persistence will be added when Prisma is connected.
      </p>
    </div>
  )
}
