'use client'

import { useState } from 'react'
import { useRouter } from '@/i18n/navigation'
import { Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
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
import type { FlowerWithColors, FlowerColor } from '@/types/flower'

type FlowerFormData = {
  name: string
  description: string
  basePrice: string
  categoryId: string
  colorIds: string[]
  inStock: boolean
  imageUrl: string
}

type FlowerFormProps = {
  flower?: FlowerWithColors
  mode: 'create' | 'edit'
}

export function FlowerForm({ flower, mode }: FlowerFormProps) {
  const router = useRouter()
  const t = useTranslations('admin')
  const { categories, colors, addFlower, updateFlower } = useAdminStore()
  
  const [formData, setFormData] = useState<FlowerFormData>({
    name: flower?.name ?? '',
    description: flower?.description ?? '',
    basePrice: flower?.basePrice.toString() ?? '',
    categoryId: flower?.categoryId ?? categories[0]?.id ?? '',
    colorIds: flower?.colors.map((c) => c.colorId) ?? [],
    inStock: flower?.inStock ?? true,
    imageUrl: flower?.imageUrl ?? '',
  })
  
  const [errors, setErrors] = useState<Partial<Record<keyof FlowerFormData, string>>>({})

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FlowerFormData, string>> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = t('flowerForm.errors.nameRequired')
    }
    
    if (!formData.basePrice || isNaN(parseFloat(formData.basePrice)) || parseFloat(formData.basePrice) <= 0) {
      newErrors.basePrice = t('flowerForm.errors.priceRequired')
    }
    
    if (!formData.categoryId) {
      newErrors.categoryId = t('flowerForm.errors.categoryRequired')
    }
    
    if (formData.colorIds.length === 0) {
      newErrors.colorIds = t('flowerForm.errors.colorRequired')
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) return
    
    const category = categories.find((c) => c.id === formData.categoryId)
    if (!category) return
    
    const flowerColors: FlowerColor[] = formData.colorIds.map((colorId) => {
      const color = colors.find((c) => c.id === colorId)!
      return {
        colorId,
        color: { id: color.id, name: color.name, hex: color.hex },
      }
    })
    
    const flowerData = {
      name: formData.name.trim(),
      description: formData.description.trim() || null,
      basePrice: parseFloat(formData.basePrice),
      categoryId: formData.categoryId,
      category: { id: category.id, name: category.name, slug: category.slug },
      colors: flowerColors,
      inStock: formData.inStock,
      imageUrl: formData.imageUrl.trim() || null,
    }
    
    if (mode === 'create') {
      addFlower(flowerData)
    } else if (flower) {
      updateFlower(flower.id, flowerData)
    }
    
    router.push('/admin/products')
  }

  const toggleColor = (colorId: string) => {
    setFormData((prev) => ({
      ...prev,
      colorIds: prev.colorIds.includes(colorId)
        ? prev.colorIds.filter((id) => id !== colorId)
        : [...prev.colorIds, colorId],
    }))
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">
          {mode === 'create' ? t('flowerForm.addFlower') : t('flowerForm.editFlower')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.name')}</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder={t('flowerForm.namePlaceholder')}
              className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
            />
            {errors.name && <p className="text-sm text-red-400">{errors.name}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.description')}</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder={t('flowerForm.descriptionPlaceholder')}
              rows={3}
              className="w-full rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {/* Base Price */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.price')}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.basePrice}
                onChange={(e) => setFormData((prev) => ({ ...prev, basePrice: e.target.value }))}
                placeholder={t('flowerForm.pricePlaceholder')}
                className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 pl-7"
              />
            </div>
            {errors.basePrice && <p className="text-sm text-red-400">{errors.basePrice}</p>}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.category')}</label>
            <Select
              value={formData.categoryId}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, categoryId: value }))}
            >
              <SelectTrigger className="bg-slate-900 border-slate-600 text-white">
                <SelectValue placeholder={t('flowerForm.selectCategory')} />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                {categories.map((category) => (
                  <SelectItem
                    key={category.id}
                    value={category.id}
                    className="text-white focus:bg-slate-700 focus:text-white"
                  >
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.categoryId && <p className="text-sm text-red-400">{errors.categoryId}</p>}
          </div>

          {/* Colors */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.colors')}</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {colors.map((color) => {
                const isSelected = formData.colorIds.includes(color.id)
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => toggleColor(color.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-pink-500 bg-pink-500/10'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full border border-slate-500"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-sm text-slate-300">{color.name}</span>
                    {isSelected && <Check className="w-3 h-3 ml-auto text-pink-400" />}
                  </button>
                )
              })}
            </div>
            {errors.colorIds && <p className="text-sm text-red-400">{errors.colorIds}</p>}
          </div>

          {/* In Stock Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.inStock')}</label>
            <button
              type="button"
              onClick={() => setFormData((prev) => ({ ...prev, inStock: !prev.inStock }))}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                formData.inStock ? 'bg-green-500' : 'bg-slate-600'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  formData.inStock ? 'left-5' : 'left-0.5'
                }`}
              />
            </button>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">{t('flowerForm.imageUrl')}</label>
            <Input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
              placeholder={t('flowerForm.imageUrlPlaceholder')}
              className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
            />
            <p className="text-xs text-slate-500">
              {t('flowerForm.imageHelp')}
            </p>
            {formData.imageUrl && (
              <div className="mt-2 w-24 h-24 rounded-lg bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center overflow-hidden">
                <span className="text-3xl">🌸</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
              {mode === 'create' ? t('flowerForm.create') : t('flowerForm.save')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/admin/products')}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {t('flowerForm.cancel')}
            </Button>
          </div>
        </form>

        {/* Note about persistence */}
        <p className="mt-6 text-xs text-slate-500 border-t border-slate-700 pt-4">
          {t('flowerForm.persistenceNote')}
        </p>
      </CardContent>
    </Card>
  )
}
