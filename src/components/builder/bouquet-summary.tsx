'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, Plus, Minus, ShoppingBag, Check, Sparkles, Mail } from 'lucide-react'
import { useBuilderStore } from '@/stores/builder-store'
import { useCartStore } from '@/stores/cart-store'
import { useNoteStore } from '@/stores/note-store'
import {
  PACKAGING_OPTIONS,
  SIZE_OPTIONS,
  MIN_STEMS,
} from '@/types/builder'
import type { PackagingOption, BouquetSize } from '@/types/builder'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

function PackagingSelector({
  value,
  onChange,
}: {
  value: PackagingOption
  onChange: (option: PackagingOption) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {PACKAGING_OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'p-3 rounded-lg border-2 transition-all text-left',
            value === option.id
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50'
          )}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{option.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{option.name}</p>
              <p className="text-xs text-muted-foreground">
                {option.price === 0 ? 'Free' : `$${option.price.toFixed(2)}`}
              </p>
            </div>
            {value === option.id && (
              <Check className="h-4 w-4 text-primary flex-shrink-0" />
            )}
          </div>
        </button>
      ))}
    </div>
  )
}

function SizeSelector({
  value,
  onChange,
  currentStems,
}: {
  value: BouquetSize
  onChange: (size: BouquetSize) => void
  currentStems: number
}) {
  return (
    <div className="flex gap-2">
      {SIZE_OPTIONS.map((option) => {
        const isRecommended =
          currentStems >= option.minStems && currentStems <= option.maxStems
        return (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              'flex-1 p-2 rounded-lg border-2 transition-all text-center',
              value === option.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            )}
          >
            <p className="font-medium text-sm">{option.name}</p>
            <p className="text-xs text-muted-foreground">{option.description}</p>
            {isRecommended && currentStems > 0 && (
              <Badge variant="secondary" className="mt-1 text-xs">
                Ideal
              </Badge>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function BouquetSummary() {
  const router = useRouter()
  const [showSuccess, setShowSuccess] = useState(false)

  const flowers = useBuilderStore((state) => state.flowers)
  const packaging = useBuilderStore((state) => state.packaging)
  const size = useBuilderStore((state) => state.size)
  const presetName = useBuilderStore((state) => state.presetName)
  const removeFlower = useBuilderStore((state) => state.removeFlower)
  const updateQuantity = useBuilderStore((state) => state.updateQuantity)
  const setPackaging = useBuilderStore((state) => state.setPackaging)
  const setSize = useBuilderStore((state) => state.setSize)
  const clearBuilder = useBuilderStore((state) => state.clearBuilder)
  const totalStems = useBuilderStore((state) => state.totalStems())
  const subtotal = useBuilderStore((state) => state.subtotal())
  const packagingPrice = useBuilderStore((state) => state.packagingPrice())
  const total = useBuilderStore((state) => state.total())
  const meetsMinimum = useBuilderStore((state) => state.meetsMinimum())

  const addToCart = useCartStore((state) => state.addItem)
  
  // Note store
  const hasNote = useNoteStore((state) => state.hasNote())
  const noteMode = useNoteStore((state) => state.mode)
  const getNoteForCart = useNoteStore((state) => state.getNoteForCart)
  const clearNote = useNoteStore((state) => state.clearNote)

  const handleAddToCart = () => {
    if (!meetsMinimum) return

    // Create a unique ID for this custom bouquet
    const customId = `custom-${Date.now()}`
    
    // Get note data
    const noteData = getNoteForCart()

    addToCart({
      id: customId,
      type: 'custom',
      name: presetName ? `Custom: ${presetName}` : 'Custom Bouquet',
      quantity: 1,
      unitPrice: total,
      customDetails: {
        flowers: flowers.map((f) => ({
          name: f.flowerName,
          color: f.colorName,
          quantity: f.quantity,
        })),
        ...noteData,
      },
    })

    // Show success message
    setShowSuccess(true)

    // Clear builder and note
    clearBuilder()
    clearNote()

    // Navigate to cart after a short delay
    setTimeout(() => {
      router.push('/cart')
    }, 1500)
  }

  const isEmpty = flowers.length === 0

  return (
    <Card className="sticky top-24">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Your Bouquet
        </CardTitle>
        {presetName && (
          <Badge variant="secondary" className="w-fit">
            Based on: {presetName}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
            <Check className="h-6 w-6 text-green-600 mx-auto mb-1" />
            <p className="text-sm font-medium text-green-800">
              Added to cart!
            </p>
            <p className="text-xs text-green-600">Redirecting...</p>
          </div>
        )}

        {/* Empty State */}
        {isEmpty && !showSuccess && (
          <div className="text-center py-6 text-muted-foreground">
            <div className="text-4xl mb-2">💐</div>
            <p className="text-sm">
              Start adding flowers to build your perfect bouquet!
            </p>
            <p className="text-xs mt-1">
              Minimum {MIN_STEMS} stems required
            </p>
          </div>
        )}

        {/* Selected Flowers */}
        {!isEmpty && !showSuccess && (
          <>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {flowers.map((flower) => (
                <div
                  key={`${flower.flowerId}-${flower.colorId}`}
                  className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg"
                >
                  {/* Color indicator */}
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 border"
                    style={{ backgroundColor: flower.colorHex }}
                    title={flower.colorName}
                  />

                  {/* Flower info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {flower.flowerName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {flower.colorName} • $
                      {(flower.pricePerStem * flower.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() =>
                        updateQuantity(
                          flower.flowerId,
                          flower.colorId,
                          flower.quantity - 1
                        )
                      }
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm">
                      {flower.quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() =>
                        updateQuantity(
                          flower.flowerId,
                          flower.colorId,
                          flower.quantity + 1
                        )
                      }
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Remove button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-destructive hover:text-destructive"
                    onClick={() =>
                      removeFlower(flower.flowerId, flower.colorId)
                    }
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t pt-3 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Stems ({totalStems})
                </span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Packaging</span>
                <span>
                  {packagingPrice === 0 ? 'Free' : `$${packagingPrice.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-1 border-t">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <p className="text-sm font-medium mb-2">Bouquet Size</p>
              <SizeSelector
                value={size}
                onChange={setSize}
                currentStems={totalStems}
              />
            </div>

            {/* Packaging Selector */}
            <div>
              <p className="text-sm font-medium mb-2">Packaging</p>
              <PackagingSelector value={packaging} onChange={setPackaging} />
            </div>

            {/* Note Indicator */}
            {hasNote && (
              <div className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg border border-primary/20">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-primary font-medium">
                  {noteMode === 'typed' ? 'Typed note' : 'Handwritten note'} included
                </span>
              </div>
            )}

            {/* Add to Cart Button */}
            <div className="pt-2">
              <Button
                className="w-full"
                size="lg"
                onClick={handleAddToCart}
                disabled={!meetsMinimum}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
              {!meetsMinimum && (
                <p className="text-xs text-center text-muted-foreground mt-2">
                  Add at least {MIN_STEMS - totalStems} more stem
                  {MIN_STEMS - totalStems > 1 ? 's' : ''} to continue
                </p>
              )}
            </div>

            {/* Clear Button */}
            <Button
              variant="ghost"
              size="sm"
              className="w-full"
              onClick={clearBuilder}
            >
              Clear All
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export function MobileBouquetSummary() {
  const router = useRouter()
  const [isExpanded, setIsExpanded] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const flowers = useBuilderStore((state) => state.flowers)
  const packaging = useBuilderStore((state) => state.packaging)
  const size = useBuilderStore((state) => state.size)
  const presetName = useBuilderStore((state) => state.presetName)
  const removeFlower = useBuilderStore((state) => state.removeFlower)
  const updateQuantity = useBuilderStore((state) => state.updateQuantity)
  const setPackaging = useBuilderStore((state) => state.setPackaging)
  const setSize = useBuilderStore((state) => state.setSize)
  const clearBuilder = useBuilderStore((state) => state.clearBuilder)
  const totalStems = useBuilderStore((state) => state.totalStems())
  const subtotal = useBuilderStore((state) => state.subtotal())
  const packagingPrice = useBuilderStore((state) => state.packagingPrice())
  const total = useBuilderStore((state) => state.total())
  const meetsMinimum = useBuilderStore((state) => state.meetsMinimum())

  const addToCart = useCartStore((state) => state.addItem)
  
  // Note store
  const hasNote = useNoteStore((state) => state.hasNote())
  const noteMode = useNoteStore((state) => state.mode)
  const getNoteForCart = useNoteStore((state) => state.getNoteForCart)
  const clearNote = useNoteStore((state) => state.clearNote)

  const handleAddToCart = () => {
    if (!meetsMinimum) return

    const customId = `custom-${Date.now()}`
    
    // Get note data
    const noteData = getNoteForCart()

    addToCart({
      id: customId,
      type: 'custom',
      name: presetName ? `Custom: ${presetName}` : 'Custom Bouquet',
      quantity: 1,
      unitPrice: total,
      customDetails: {
        flowers: flowers.map((f) => ({
          name: f.flowerName,
          color: f.colorName,
          quantity: f.quantity,
        })),
        ...noteData,
      },
    })

    setShowSuccess(true)
    clearBuilder()
    clearNote()

    setTimeout(() => {
      router.push('/cart')
    }, 1500)
  }

  const isEmpty = flowers.length === 0

  if (isEmpty) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t shadow-lg lg:hidden">
      {/* Success State */}
      {showSuccess && (
        <div className="p-4 bg-green-50 text-center">
          <Check className="h-6 w-6 text-green-600 mx-auto mb-1" />
          <p className="text-sm font-medium text-green-800">Added to cart!</p>
        </div>
      )}

      {!showSuccess && (
        <>
          {/* Collapsed Bar */}
          <button
            className="w-full p-4 flex items-center justify-between"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-medium">
                {totalStems} stem{totalStems !== 1 ? 's' : ''}
              </span>
              {hasNote && (
                <Mail className="h-4 w-4 text-primary" />
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold">${total.toFixed(2)}</span>
              <Badge variant={isExpanded ? 'secondary' : 'default'}>
                {isExpanded ? 'Hide' : 'View'}
              </Badge>
            </div>
          </button>

          {/* Expanded Content */}
          {isExpanded && (
            <div className="px-4 pb-4 space-y-3 max-h-[60vh] overflow-y-auto">
              {/* Flowers List */}
              <div className="space-y-2">
                {flowers.map((flower) => (
                  <div
                    key={`${flower.flowerId}-${flower.colorId}`}
                    className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex-shrink-0 border"
                      style={{ backgroundColor: flower.colorHex }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {flower.flowerName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {flower.colorName}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() =>
                          updateQuantity(
                            flower.flowerId,
                            flower.colorId,
                            flower.quantity - 1
                          )
                        }
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center text-sm">
                        {flower.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() =>
                          updateQuantity(
                            flower.flowerId,
                            flower.colorId,
                            flower.quantity + 1
                          )
                        }
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive"
                      onClick={() =>
                        removeFlower(flower.flowerId, flower.colorId)
                      }
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t pt-2 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Packaging</span>
                  <span>
                    {packagingPrice === 0
                      ? 'Free'
                      : `$${packagingPrice.toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Size */}
              <div>
                <p className="text-xs font-medium mb-1">Size</p>
                <SizeSelector
                  value={size}
                  onChange={setSize}
                  currentStems={totalStems}
                />
              </div>

              {/* Packaging */}
              <div>
                <p className="text-xs font-medium mb-1">Packaging</p>
                <PackagingSelector value={packaging} onChange={setPackaging} />
              </div>

              {/* Note Indicator */}
              {hasNote && (
                <div className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg border border-primary/20">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-xs text-primary font-medium">
                    {noteMode === 'typed' ? 'Typed' : 'Handwritten'} note included
                  </span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearBuilder}
                  className="flex-shrink-0"
                >
                  Clear
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={!meetsMinimum}
                >
                  <ShoppingBag className="h-4 w-4 mr-1" />
                  Add to Cart
                </Button>
              </div>
              {!meetsMinimum && (
                <p className="text-xs text-center text-muted-foreground">
                  Add {MIN_STEMS - totalStems} more stem
                  {MIN_STEMS - totalStems > 1 ? 's' : ''}
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
