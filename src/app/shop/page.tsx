import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ShopPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="text-6xl">💐</div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Shop Coming Soon
        </h1>
        <p className="text-lg text-muted-foreground">
          We&apos;re working hard to bring you a beautiful selection of flowers and bouquets. Check back soon!
        </p>
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
