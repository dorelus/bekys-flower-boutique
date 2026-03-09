'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart } from 'lucide-react'
import type { FlowerWithColors } from '@/types/flower'
import { useCartStore } from '@/stores/cart-store'

type FlowerCardProps = {
  flower: FlowerWithColors
}

/** Get a gradient based on the flower's primary color */
function getFlowerGradient(flower: FlowerWithColors): string {
  const primaryColor = flower.colors[0]?.color.hex ?? '#FF69B4'
  // Create a light version of the color for gradient
  const gradients: Record<string, string> = {
    '#DC143C': 'from-red-200 via-rose-300 to-red-400',
    '#FF69B4': 'from-pink-200 via-rose-300 to-pink-400',
    '#FFFFFF': 'from-gray-100 via-white to-gray-200',
    '#FFD700': 'from-yellow-200 via-amber-300 to-yellow-400',
    '#FF8C00': 'from-orange-200 via-amber-300 to-orange-400',
    '#9370DB': 'from-purple-200 via-violet-300 to-purple-400',
    '#E6E6FA': 'from-purple-100 via-lavender to-purple-200',
  }
  return gradients[primaryColor] || 'from-pink-200 via-rose-300 to-pink-400'
}

export function FlowerCard({ flower }: FlowerCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: flower.id,
      type: 'flower',
      name: flower.name,
      unitPrice: flower.basePrice,
      imageUrl: flower.imageUrl ?? undefined,
    })
    setIsAdding(true)
    setTimeout(() => setIsAdding(false), 2000)
  }

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image Area with gradient placeholder */}
      <div
        className={`relative aspect-square bg-gradient-to-br ${getFlowerGradient(flower)} flex items-center justify-center`}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
        <span className="text-5xl opacity-80 relative z-10">🌸</span>
        <Badge
          variant="secondary"
          className="absolute top-3 left-3 bg-background/90"
        >
          {flower.category.name}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-1">
          {flower.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {flower.description}
        </p>

        {/* Color dots */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-muted-foreground">Colors:</span>
          <div className="flex gap-1">
            {flower.colors.map((fc) => (
              <div
                key={fc.colorId}
                className="w-4 h-4 rounded-full border border-border shadow-sm"
                style={{ backgroundColor: fc.color.hex }}
                title={fc.color.name}
              />
            ))}
          </div>
        </div>

        <p className="text-lg font-bold text-primary">
          ${flower.basePrice.toFixed(2)}
          <span className="text-sm font-normal text-muted-foreground">
            {' '}
            / stem
          </span>
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={isAdding || !flower.inStock}
          className="w-full"
        >
          {isAdding ? (
            'Added ✓'
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
