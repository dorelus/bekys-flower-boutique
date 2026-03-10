"use client"

import { Link } from "@/i18n/navigation"
import { Flower2 } from "lucide-react"
import { useHydratedCart } from "@/stores/cart-store"
import { Button } from "@/components/ui/button"
import { CartItem, OrderSummary, OrderSummaryMobile } from "@/components/cart"

export default function CartPage() {
  const { items, totalItems, hydrated } = useHydratedCart()

  // Loading state
  if (!hydrated) {
    return (
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="animate-pulse">
          <div className="h-10 bg-secondary rounded w-64 mb-8"></div>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-32 bg-secondary rounded"></div>
              <div className="h-32 bg-secondary rounded"></div>
            </div>
            <div className="h-64 bg-secondary rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  // Empty cart state
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="w-24 h-24 mx-auto rounded-full bg-secondary/50 flex items-center justify-center">
            <span className="text-5xl">🌷</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Your Cart is Empty
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Looks like you haven&apos;t added any bouquets yet! Browse our beautiful selection or create your own custom arrangement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg">
              <Link href="/shop">
                <Flower2 className="h-4 w-4 mr-2" />
                Browse Our Collection
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/custom">Build a Custom Bouquet</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Cart with items
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 pb-32 lg:pb-12">
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
        Your Cart{" "}
        <span className="text-muted-foreground font-normal">
          ({totalItems} {totalItems === 1 ? "item" : "items"})
        </span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Order Summary - Desktop */}
        <div className="hidden lg:block">
          <OrderSummary />
        </div>
      </div>

      {/* Order Summary - Mobile (sticky bottom) */}
      <OrderSummaryMobile />
    </div>
  )
}
