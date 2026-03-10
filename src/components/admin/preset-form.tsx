'use client'

import { useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { Plus, Trash2 } from 'lucide-react'
import { useAdminStore } from '@/stores/admin-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice } from '@/lib/format'
import type { BouquetPresetWithItems, BouquetPresetItem } from '@/types/flower'

type PresetItem = {
  flowerId: string
  quantity: number
}

type PresetFormData = {
  name: string
  description: string
  price: string
  imageUrl: string
  items: PresetItem[]
}

type PresetFormProps = {
  preset?: BouquetPresetWithItems
  mode: 'create' | 'edit'
}

export function PresetForm({ preset, mode }: PresetFormProps) {
  const router = useRouter()
  const t = useTranslations('admin.presetForm')
  const { flowers, addPreset, updatePreset } = useAdminStore()
  
  const [formData, setFormData] = useState<PresetFormData>({
    name: preset?.name ?? '',
    description: preset?.description ?? '',
    price: preset?.price.toString() ?? '',
    imageUrl: preset?.imageUrl ?? '',
    items: preset?.items.map((item) => ({
      flowerId: item.flowerId,
      quantity: item.quantity,
    })) ?? [],
  })
  
  const [errors, setErrors] = useState<Partial<Record<keyof PresetFormData, string>>>({})

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof PresetFormData, string>> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = t('errors.nameRequired')
    }
    
    if (!formData.price || isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      newErrors.price = t('errors.priceRequired')
    }
    
    if (formData.items.length === 0) {
      newErrors.items = t('errors.flowersRequired')
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) return
    
    // Build preset items with flower data
    const presetItems: Omit<BouquetPresetItem, 'id'>[] = formData.items.map((item) => {
      const flower = flowers.find((f) => f.id === item.flowerId)!
      return {
        flowerId: item.flowerId,
        quantity: item.quantity,
        flower: {
          id: flower.id,
          name: flower.name,
          basePrice: flower.basePrice,
          imageUrl: flower.imageUrl,
        },
      }
    })
    
    const presetData = {
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      price: parseFloat(formData.price),
      imageUrl: formData.imageUrl.trim() || null,
      items: presetItems,
    }
    
    if (mode === 'create') {
      addPreset(presetData)
    } else if (preset) {
      // For update, include the existing IDs
      const updatedItems = presetItems.map((item, index) => ({
        ...item,
        id: preset.items[index]?.id || '',
      }))
      updatePreset(preset.id, { ...presetData, items: updatedItems })
    }
    
    router.push('/admin/products/presets')
  }

  const addItem = () => {
    // Add a new item with the first available flower
    const availableFlower = flowers.find(
      (f) => f.inStock && !formData.items.some((item) => item.flowerId === f.id)
    ) ?? flowers[0]
    
    if (availableFlower) {
      setFormData((prev) => ({
        ...prev,
        items: [...prev.items, { flowerId: availableFlower.id, quantity: 1 }],
      }))
    }
  }

  const updateItem = (index: number, field: 'flowerId' | 'quantity', value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }))
  }

  const removeItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }))
  }

  // Calculate total stems
  const totalStems = formData.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">
          {mode === 'create' ? t('createNewPreset') : t('editPresetTitle')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('name')}</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder={t('namePlaceholder')}
              className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
            />
            {errors.name && <p className="text-sm text-red-400">{errors.name}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('description')}</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder={t('descriptionPlaceholder')}
              rows={3}
              className="w-full rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('price')}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">lei</span>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                placeholder={t('pricePlaceholder')}
                className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 pl-8"
              />
            </div>
            {errors.price && <p className="text-sm text-red-400">{errors.price}</p>}
          </div>

          {/* Included Flowers */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-300">
                {t('includedFlowers')} ({t('stems', { count: totalStems })})
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
                className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <Plus className="h-4 w-4 mr-1" />
                {t('addFlower')}
              </Button>
            </div>

            <div className="space-y-2">
              {formData.items.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700"
                  >
                    {/* Flower selector */}
                    <Select
                      value={item.flowerId}
                      onValueChange={(value) => updateItem(index, 'flowerId', value)}
                    >
                      <SelectTrigger className="flex-1 bg-slate-900 border-slate-600 text-white">
                        <SelectValue placeholder={t('selectFlower')} />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-800 border-slate-700">
                        {flowers.map((flower) => (
                          <SelectItem
                            key={flower.id}
                            value={flower.id}
                            className="text-white focus:bg-slate-700 focus:text-white"
                          >
                            {flower.name} - {formatPrice(flower.basePrice)}{t('perStem')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-400">{t('quantity')}</span>
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                        className="w-20 bg-slate-900 border-slate-600 text-white text-center"
                      />
                    </div>

                    {/* Remove button */}
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => removeItem(index)}
                      className="h-8 w-8 text-slate-400 hover:text-red-400 hover:bg-slate-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )
              })}

              {formData.items.length === 0 && (
                <p className="text-center text-slate-500 py-4 bg-slate-900/30 rounded-lg border border-dashed border-slate-700">
                  {t('noFlowersAdded')}
                </p>
              )}
            </div>
            {errors.items && <p className="text-sm text-red-400">{errors.items}</p>}
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('image')}</label>
            <Input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
              placeholder={t('imageUrlPlaceholder')}
              className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
            />
            <p className="text-xs text-slate-500">
              {t('imageHelp')}
            </p>
            {formData.imageUrl && (
              <div className="mt-2 w-24 h-24 rounded-lg bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center overflow-hidden">
                <span className="text-3xl">💐</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
              {mode === 'create' ? t('create') : t('save')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/admin/products/presets')}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {t('cancel')}
            </Button>
          </div>
        </form>

        {/* Note about persistence */}
        <p className="mt-6 text-xs text-slate-500 border-t border-slate-700 pt-4">
          {t('persistenceNote')}
        </p>
      </CardContent>
    </Card>
  )
}
