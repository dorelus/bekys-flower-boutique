"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/navigation"
import Image from "next/image"
import { Minus, Plus, Pencil, Trash2, StickyNote, ImageIcon } from "lucide-react"
import type { CartItem as CartItemType } from "@/types/cart"
import { useCartStore } from "@/stores/cart-store"
import { useBuilderStore } from "@/stores/builder-store"
import { useHydratedCurrency } from "@/stores/currency-store"
import { getPackagingDetails } from "@/types/builder"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/format"

type CartItemProps = {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const t = useTranslations("cart")
  const tBuilder = useTranslations("builder")
  const router = useRouter()
  const { currency } = useHydratedCurrency()
  const [confirmingRemove, setConfirmingRemove] = useState(false)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const loadPreset = useBuilderStore((state) => state.loadPreset)
  const setPackaging = useBuilderStore((state) => state.setPackaging)
  const clearBuilder = useBuilderStore((state) => state.clearBuilder)

  const packagingDetails = item.packaging
    ? getPackagingDetails(item.packaging)
    : null

  const flowerSummary = item.customDetails?.flowers
    .map((f) => `${f.quantity} ${f.color} ${f.name}`)
    .join(", ")

  const handleIncrement = () => {
    if (item.quantity < 10) {
      updateQuantity(item.id, item.quantity + 1)
    }
  }

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1)
    }
  }

  const handleEdit = () => {
    if (item.type === "custom" && item.customDetails?.builderFlowers) {
      // Load the builder state from the cart item
      clearBuilder()
      loadPreset({
        flowers: item.customDetails.builderFlowers,
        name: "",
      })
      if (item.packaging) {
        setPackaging(item.packaging)
      }
      // Navigate to the custom builder
      router.push("/custom")
    }
  }

  const handleRemove = () => {
    if (confirmingRemove) {
      removeItem(item.id)
    } else {
      setConfirmingRemove(true)
      // Auto-cancel confirmation after 3 seconds
      setTimeout(() => setConfirmingRemove(false), 3000)
    }
  }

  const handleCancelRemove = () => {
    setConfirmingRemove(false)
  }

  const lineTotal = item.unitPrice * item.quantity

  return (
    <div className="flex gap-4 p-4 bg-card border border-border rounded-lg">
      {/* Image or placeholder */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-secondary flex-shrink-0 flex items-center justify-center overflow-hidden relative">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <span className="text-3xl sm:text-4xl">
            {item.type === "custom"
              ? "💐"
              : item.type === "bouquet"
              ? "🌹"
              : "🌸"}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground">
              {item.type === "custom" ? t("customBouquet") : item.name}
            </h3>
            
            {/* Flower summary for custom bouquets */}
            {item.type === "custom" && flowerSummary && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {flowerSummary}
              </p>
            )}

            {/* Bouquet description */}
            {item.type === "bouquet" && (
              <p className="text-sm text-muted-foreground mt-1">{item.name}</p>
            )}
          </div>

          {/* Line total - shown on desktop */}
          <span className="font-semibold text-foreground hidden sm:block">
            {formatPrice(lineTotal, currency)}
          </span>
        </div>

        {/* Packaging */}
        {packagingDetails && (
          <p className="text-sm text-muted-foreground mt-2">
            {packagingDetails.emoji} {tBuilder(`packagingOption.${item.packaging}.name` as Parameters<typeof tBuilder>[0])}
          </p>
        )}

        {/* Note preview */}
        {item.customDetails?.noteText && (
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <StickyNote className="h-4 w-4 flex-shrink-0" />
            <span className="truncate italic">
              &quot;{item.customDetails.noteText}&quot;
            </span>
          </div>
        )}
        {item.customDetails?.noteImageUrl && (
          <div className="flex items-center gap-2 mt-2">
            <ImageIcon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <div className="w-12 h-12 rounded border overflow-hidden relative bg-white">
              <Image
                src={item.customDetails.noteImageUrl}
                alt={t("handwrittenNote")}
                fill
                className="object-contain"
              />
            </div>
          </div>
        )}

        {/* Actions row */}
        <div className="flex items-center justify-between mt-4 gap-4">
          {/* Quantity adjuster */}
          <div className="flex items-center gap-1">
            <span className="text-sm text-muted-foreground mr-2">{t("qtyLabel")}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
            >
              <Minus className="h-3 w-3" />
              <span className="sr-only">{t("decreaseQty")}</span>
            </Button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={handleIncrement}
              disabled={item.quantity >= 10}
            >
              <Plus className="h-3 w-3" />
              <span className="sr-only">{t("increaseQty")}</span>
            </Button>
          </div>

          {/* Line total - shown on mobile */}
          <span className="font-semibold text-foreground sm:hidden">
            {formatPrice(lineTotal, currency)}
          </span>

          {/* Edit and Remove buttons */}
          <div className="flex items-center gap-2">
            {item.type === "custom" && item.customDetails?.builderFlowers && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleEdit}
                className="text-muted-foreground hover:text-foreground"
              >
                <Pencil className="h-4 w-4 mr-1" />
                {t("edit")}
              </Button>
            )}

            {confirmingRemove ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-destructive">{t("removeConfirm")}</span>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleRemove}
                >
                  {t("yes")}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelRemove}
                >
                  {t("no")}
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemove}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                {t("remove")}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
