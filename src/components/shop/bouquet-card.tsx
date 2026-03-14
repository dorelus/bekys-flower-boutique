'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Eye } from 'lucide-react'
import type { BouquetPresetWithItems } from '@/types/flower'
import { getBouquetStemCount } from '@/server/data/flowers'
import { useCartStore } from '@/stores/cart-store'
import { formatPrice } from '@/lib/format'
import { useHydratedCurrency } from '@/stores/currency-store'

type BouquetCardProps = {
  bouquet: BouquetPresetWithItems
}

/** Get a gradient based on the bouquet's primary flowers */
function getBouquetGradient(bouquet: BouquetPresetWithItems): string {
  // Default floral gradient if no specific pattern
  const gradients: Record<string, string> = {
    'bouquet-classic-romance': 'from-rose-400 via-red-400 to-rose-500',
    'bouquet-spring-garden': 'from-yellow-300 via-pink-300 to-green-300',
    'bouquet-elegant-orchid': 'from-purple-300 via-white to-pink-200',
  }
  return gradients[bouquet.id] || 'from-rose-300 via-pink-300 to-purple-300'
}

export function BouquetCard({ bouquet }: BouquetCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const stemCount = getBouquetStemCount(bouquet)
  const t = useTranslations()
  const { currency } = useHydratedCurrency()

  const bouquetName = t(`products.bouquets.${bouquet.id}.name`)
  const bouquetDesc = t(`products.bouquets.${bouquet.id}.description`)

  const handleAddToCart = () => {
    addItem({
      id: bouquet.id,
      type: 'bouquet',
      name: bouquetName,
      unitPrice: bouquet.price,
      imageUrl: bouquet.imageUrl ?? undefined,
    })
    setIsAdding(true)
    setTimeout(() => setIsAdding(false), 2000)
  }

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image Area */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {bouquet.imageUrl ? (
          <Image
            src={bouquet.imageUrl}
            alt={bouquetName}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${getBouquetGradient(bouquet)} flex items-center justify-center`}
          >
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
            <span className="text-6xl opacity-80 relative z-10">💐</span>
          </div>
        )}
        <Badge className="absolute top-3 right-3 bg-background/90 text-foreground z-10">
          {t('shop.stems', { count: stemCount })}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-1">
          {bouquetName}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {bouquetDesc}
        </p>
        <p className="text-xl font-bold text-primary">
          {formatPrice(bouquet.price, currency)}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/shop/${bouquet.id}`}>
            <Eye className="w-4 h-4 mr-2" />
            {t('shop.viewDetails')}
          </Link>
        </Button>
        <Button
          onClick={handleAddToCart}
          disabled={isAdding}
          className="flex-1"
        >
          {isAdding ? t('shop.added') : t('shop.addToCart')}
        </Button>
      </CardFooter>
    </Card>
  )
}
