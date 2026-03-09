"use client"

import Link from "next/link"
import { useHydratedCart } from "@/stores/cart-store"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/format"

export function OrderSummary() {
  const { totalPrice, totalItems, hydrated } = useHydratedCart()

  if (!hydrated) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 animate-pulse">
        <div className="h-6 bg-secondary rounded w-1/2 mb-6"></div>
        <div className="space-y-3">
          <div className="h-4 bg-secondary rounded"></div>
          <div className="h-4 bg-secondary rounded"></div>
          <div className="h-4 bg-secondary rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold text-foreground mb-6">
        Order Summary
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">
            Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
          </span>
          <span className="font-medium text-foreground">
            {formatPrice(totalPrice)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Delivery</span>
          <span className="text-muted-foreground italic">
            Calculated at checkout
          </span>
        </div>

        <div className="border-t border-border pt-3 mt-3">
          <div className="flex justify-between text-base">
            <span className="font-medium text-foreground">Estimated Total</span>
            <span className="font-semibold text-foreground">
              {formatPrice(totalPrice)}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 mt-6">
        <Button asChild className="w-full" size="lg">
          <Link href="/checkout">Proceed to Checkout</Link>
        </Button>
        <Button asChild variant="outline" className="w-full">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  )
}

/** Mobile sticky version for bottom of page */
export function OrderSummaryMobile() {
  const { totalPrice, totalItems, hydrated } = useHydratedCart()

  if (!hydrated || totalItems === 0) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 lg:hidden z-40">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Estimated Total</p>
          <p className="text-lg font-semibold text-foreground">
            {formatPrice(totalPrice)}
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/checkout">Checkout</Link>
        </Button>
      </div>
    </div>
  )
}
