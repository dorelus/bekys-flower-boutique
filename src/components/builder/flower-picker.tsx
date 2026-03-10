'use client'

import { useState, useMemo } from 'react'
import { Search, Plus, Minus, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useBuilderStore } from '@/stores/builder-store'
import { flowers, categories, colors } from '@/server/data/flowers'
import type { FlowerWithColors } from '@/types/flower'
import type { BuilderFlower } from '@/types/builder'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

type FlowerCardProps = {
  flower: FlowerWithColors
  onAdd: (flower: BuilderFlower) => void
}

function FlowerCard({ flower, onAdd }: FlowerCardProps) {
  const t = useTranslations('builder')
  const tProducts = useTranslations('products')
  const { currency } = useHydratedCurrency()
  const [selectedColorId, setSelectedColorId] = useState<string>(
    flower.colors[0]?.colorId ?? ''
  )
  const [quantity, setQuantity] = useState(1)

  const selectedColor = flower.colors.find((c) => c.colorId === selectedColorId)

  const handleAdd = () => {
    if (!selectedColor) return

    onAdd({
      flowerId: flower.id,
      flowerName: flower.name,
      colorId: selectedColor.colorId,
      colorName: selectedColor.color.name,
      colorHex: selectedColor.color.hex,
      quantity,
      pricePerStem: flower.basePrice,
    })

    // Reset quantity after adding
    setQuantity(1)
  }

  // Get translated flower name
  const flowerName = tProducts(`flowers.${flower.id}.name`)
  // Get translated category name
  const categoryName = tProducts(`categories.${flower.category.id}`)
  // Get translated selected color name
  const selectedColorName = selectedColor ? tProducts(`colors.${selectedColor.colorId}`) : ''

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex flex-col gap-3">
          {/* Flower Name & Price */}
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-foreground">{flowerName}</h3>
              <p className="text-sm text-muted-foreground">
                {formatPrice(flower.basePrice, currency)} {t('perStem')}
              </p>
            </div>
            <Badge variant="secondary" className="text-xs">
              {categoryName}
            </Badge>
          </div>

          {/* Color Selection */}
          <div className="flex flex-wrap gap-2">
            {flower.colors.map(({ colorId, color }) => {
              const colorName = tProducts(`colors.${colorId}`)
              return (
                <button
                  key={colorId}
                  onClick={() => setSelectedColorId(colorId)}
                  className={cn(
                    'w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center',
                    selectedColorId === colorId
                      ? 'border-primary scale-110'
                      : 'border-border hover:border-primary/50'
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={colorName}
                >
                  {selectedColorId === colorId && (
                    <Check
                      className={cn(
                        'w-4 h-4',
                        color.hex === '#FFFFFF' ? 'text-gray-600' : 'text-white'
                      )}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Selected Color Name */}
          <p className="text-xs text-muted-foreground">
            {t('selectedCount', { color: selectedColorName || 'None' })}
          </p>

          {/* Quantity & Add */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-8 text-center text-sm font-medium">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={handleAdd}
              size="sm"
              className="flex-1"
              disabled={!selectedColor}
            >
              <Plus className="h-4 w-4 mr-1" />
              {t('addStem')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function FlowerPicker() {
  const t = useTranslations('builder')
  const tProducts = useTranslations('products')
  const addFlower = useBuilderStore((state) => state.addFlower)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedColorId, setSelectedColorId] = useState<string | null>(null)

  // Filter flowers based on search, category, and color
  const filteredFlowers = useMemo(() => {
    return flowers.filter((flower) => {
      // Filter by search (search in both original name and translated name)
      if (search) {
        const translatedName = tProducts(`flowers.${flower.id}.name`)
        const searchLower = search.toLowerCase()
        if (!flower.name.toLowerCase().includes(searchLower) && 
            !translatedName.toLowerCase().includes(searchLower)) {
          return false
        }
      }

      // Filter by category
      if (selectedCategory && flower.categoryId !== selectedCategory) {
        return false
      }

      // Filter by color
      if (
        selectedColorId &&
        !flower.colors.some((c) => c.colorId === selectedColorId)
      ) {
        return false
      }

      // Only show in-stock flowers
      if (!flower.inStock) {
        return false
      }

      return true
    })
  }, [search, selectedCategory, selectedColorId, tProducts])

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory(null)
    setSelectedColorId(null)
  }

  const hasFilters = search || selectedCategory || selectedColorId

  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedCategory === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory(null)}
        >
          {t('all')}
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={selectedCategory === cat.id ? 'default' : 'outline'}
            size="sm"
            onClick={() =>
              setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
            }
          >
            {tProducts(`categories.${cat.id}`)}
          </Button>
        ))}
      </div>

      {/* Color Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">{t('colors')}</span>
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() =>
              setSelectedColorId(selectedColorId === color.id ? null : color.id)
            }
            className={cn(
              'w-6 h-6 rounded-full border-2 transition-all',
              selectedColorId === color.id
                ? 'border-primary scale-125'
                : 'border-border hover:border-primary/50'
            )}
            style={{ backgroundColor: color.hex }}
            title={tProducts(`colors.${color.id}`)}
          />
        ))}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="ml-2 text-xs"
          >
            {t('clearFilters')}
          </Button>
        )}
      </div>

      {/* Flowers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredFlowers.map((flower) => (
          <FlowerCard key={flower.id} flower={flower} onAdd={addFlower} />
        ))}
      </div>

      {/* No Results */}
      {filteredFlowers.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>{t('noFlowersMatch')}</p>
          <Button variant="link" onClick={clearFilters}>
            {t('tryDifferent')}
          </Button>
        </div>
      )}
    </div>
  )
}
