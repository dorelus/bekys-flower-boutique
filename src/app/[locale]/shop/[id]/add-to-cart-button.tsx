'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Check } from 'lucide-react'
import { useCartStore } from '@/stores/cart-store'
import type { BouquetPresetWithItems } from '@/types/flower'

type AddToCartButtonProps = {
  bouquet: BouquetPresetWithItems
}

export function AddToCartButton({ bouquet }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const t = useTranslations()

  const bouquetName = t(`products.bouquets.${bouquet.id}.name`)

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
    <Button
      onClick={handleAddToCart}
      disabled={isAdding}
      size="lg"
      className="flex-1"
    >
      {isAdding ? (
        <>
          <Check className="w-5 h-5 mr-2" />
          {t('shop.addedToCart')}
        </>
      ) : (
        <>
          <ShoppingCart className="w-5 h-5 mr-2" />
          {t('shop.addToCart')}
        </>
      )}
    </Button>
  )
}
