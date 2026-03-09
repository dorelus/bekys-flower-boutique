import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function BouquetNotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="text-6xl mb-6">🥀</div>
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Bouquet Not Found
        </h1>
        <p className="text-muted-foreground mb-8">
          Sorry, we couldn&apos;t find the bouquet you&apos;re looking for. It
          may have been removed or the link might be incorrect.
        </p>
        <Button asChild>
          <Link href="/shop">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Shop
          </Link>
        </Button>
      </div>
    </div>
  )
}
