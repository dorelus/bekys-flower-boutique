import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-secondary flex items-center justify-center">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Your Cart is Empty
        </h1>
        <p className="text-lg text-muted-foreground">
          Looks like you haven&apos;t added any flowers to your cart yet. Browse our beautiful selection to get started!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button asChild size="lg">
            <Link href="/shop">Shop Bouquets</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/custom">Build Custom</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
