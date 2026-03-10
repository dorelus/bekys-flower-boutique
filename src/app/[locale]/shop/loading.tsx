import {
  ProductGridSkeleton,
  BouquetGridSkeleton,
} from '@/components/shop/product-skeleton'

export default function ShopLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-10 bg-muted rounded animate-pulse w-48 mb-4" />
        <div className="h-5 bg-muted rounded animate-pulse w-96 max-w-full" />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar skeleton */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="space-y-6">
            <div>
              <div className="h-4 bg-muted rounded animate-pulse w-20 mb-3" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-8 bg-muted rounded animate-pulse w-20"
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="h-4 bg-muted rounded animate-pulse w-24 mb-3" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-8 bg-muted rounded animate-pulse w-24"
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="h-4 bg-muted rounded animate-pulse w-16 mb-3" />
              <div className="h-10 bg-muted rounded animate-pulse w-full" />
            </div>
          </div>
        </aside>

        {/* Main content skeleton */}
        <main className="flex-1">
          {/* Bouquets section */}
          <div className="mb-12">
            <div className="h-8 bg-muted rounded animate-pulse w-40 mb-6" />
            <BouquetGridSkeleton />
          </div>

          {/* Flowers section */}
          <div>
            <div className="h-8 bg-muted rounded animate-pulse w-40 mb-6" />
            <ProductGridSkeleton />
          </div>
        </main>
      </div>
    </div>
  )
}
