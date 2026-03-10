"use client"

import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/navigation"
import Image from "next/image"
import { ShoppingBag } from "lucide-react"
import { useHydratedCart } from "@/stores/cart-store"
import { useHydratedCurrency } from "@/stores/currency-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet"
import { formatPrice } from "@/lib/format"

type CartSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const t = useTranslations("cart")
  const tBuilder = useTranslations("builder")
  const router = useRouter()
  const { items, totalItems, totalPrice, hydrated } = useHydratedCart()
  const { currency } = useHydratedCurrency()

  const handleViewCart = () => {
    onOpenChange(false)
    router.push("/cart")
  }

  const handleCheckout = () => {
    onOpenChange(false)
    router.push("/checkout")
  }

  const handleShopNow = () => {
    onOpenChange(false)
    router.push("/shop")
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[350px] sm:w-[400px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <span>{t("yourCart")}</span>
            {hydrated && totalItems > 0 && (
              <Badge variant="secondary" className="ml-auto">
                {t("itemCount", { count: totalItems })}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Cart Contents */}
        <div className="flex-1 overflow-y-auto py-4">
          {!hydrated ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-pulse text-muted-foreground">{t("loading")}</div>
            </div>
          )           : items.length === 0 ? (
            <EmptyCartState onShopNow={handleShopNow} t={t} />
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartSheetItem key={item.id} item={item} t={t} tBuilder={tBuilder} currency={currency} />
              ))}
            </div>
          )}
        </div>

        {/* Footer with totals and buttons */}
        {hydrated && items.length > 0 && (
          <SheetFooter className="flex-col gap-3 border-t pt-4">
            <div className="flex justify-between items-center w-full text-sm">
              <span className="text-muted-foreground">{t("subtotal")}</span>
              <span className="font-semibold">{formatPrice(totalPrice, currency)}</span>
            </div>
            <Button onClick={handleCheckout} className="w-full">
              {t("checkout")}
            </Button>
            <Button variant="outline" onClick={handleViewCart} className="w-full">
              {t("viewFullCart")}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

type CartSheetTriggerProps = {
  onClick: () => void
}

export function CartSheetTrigger({ onClick }: CartSheetTriggerProps) {
  const t = useTranslations("cart")
  const { totalItems, hydrated } = useHydratedCart()

  return (
    <Button variant="ghost" size="icon" className="relative" onClick={onClick}>
      <ShoppingBag className="h-5 w-5" />
      {hydrated && totalItems > 0 && (
        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
          {totalItems}
        </Badge>
      )}
      <span className="sr-only">{t("cart")}</span>
    </Button>
  )
}

function EmptyCartState({ onShopNow, t }: { onShopNow: () => void; t: ReturnType<typeof useTranslations<"cart">> }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
        <span className="text-3xl">🌸</span>
      </div>
      <h3 className="font-semibold text-foreground mb-2">{t("emptyCartTitle")}</h3>
      <p className="text-sm text-muted-foreground mb-6">
        {t("emptyCartDescription")}
      </p>
      <Button onClick={onShopNow}>{t("shopNow")}</Button>
    </div>
  )
}

import type { CartItem } from "@/types/cart"
import type { Currency } from "@/stores/currency-store"
import { getPackagingDetails } from "@/types/builder"

function CartSheetItem({ item, t, tBuilder, currency }: { item: CartItem; t: ReturnType<typeof useTranslations<"cart">>; tBuilder: ReturnType<typeof useTranslations<"builder">>; currency: Currency }) {
  const packagingDetails = item.packaging ? getPackagingDetails(item.packaging) : null
  
  const flowerSummary = item.customDetails?.flowers
    .map((f) => `${f.quantity} ${f.color} ${f.name}`)
    .join(", ")

  return (
    <div className="flex gap-3 p-3 bg-secondary/30 rounded-lg">
      {/* Image or placeholder */}
      <div className="w-16 h-16 rounded-md bg-secondary flex-shrink-0 flex items-center justify-center overflow-hidden relative">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
          />
        ) : (
          <span className="text-2xl">
            {item.type === "custom" ? "💐" : item.type === "bouquet" ? "🌹" : "🌸"}
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-sm text-foreground truncate">{item.name}</h4>
        
        {item.type === "custom" && flowerSummary && (
          <p className="text-xs text-muted-foreground truncate">{flowerSummary}</p>
        )}
        
        {packagingDetails && (
          <p className="text-xs text-muted-foreground">
            {packagingDetails.emoji} {tBuilder(`packagingOption.${item.packaging}.name` as Parameters<typeof tBuilder>[0])}
          </p>
        )}

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">{t("qty", { count: item.quantity })}</span>
          <span className="text-sm font-medium">
            {formatPrice(item.unitPrice * item.quantity, currency)}
          </span>
        </div>
      </div>
    </div>
  )
}
