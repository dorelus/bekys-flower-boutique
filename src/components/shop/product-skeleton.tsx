import { Card, CardContent, CardFooter } from '@/components/ui/card'

export function ProductSkeleton() {
  return (
    <Card className="overflow-hidden">
      {/* Image skeleton */}
      <div className="aspect-square bg-muted animate-pulse" />

      <CardContent className="p-4">
        {/* Title skeleton */}
        <div className="h-6 bg-muted rounded animate-pulse mb-2" />
        {/* Description skeleton */}
        <div className="h-4 bg-muted rounded animate-pulse mb-1" />
        <div className="h-4 bg-muted rounded animate-pulse w-2/3 mb-3" />
        {/* Price skeleton */}
        <div className="h-6 bg-muted rounded animate-pulse w-1/3" />
      </CardContent>

      <CardFooter className="p-4 pt-0">
        {/* Button skeleton */}
        <div className="h-10 bg-muted rounded animate-pulse w-full" />
      </CardFooter>
    </Card>
  )
}

export function BouquetSkeleton() {
  return (
    <Card className="overflow-hidden">
      {/* Image skeleton - different aspect ratio for bouquets */}
      <div className="aspect-[4/3] bg-muted animate-pulse" />

      <CardContent className="p-4">
        {/* Title skeleton */}
        <div className="h-6 bg-muted rounded animate-pulse mb-2" />
        {/* Description skeleton */}
        <div className="h-4 bg-muted rounded animate-pulse mb-1" />
        <div className="h-4 bg-muted rounded animate-pulse w-2/3 mb-3" />
        {/* Price skeleton */}
        <div className="h-7 bg-muted rounded animate-pulse w-1/4" />
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        {/* Button skeletons */}
        <div className="h-10 bg-muted rounded animate-pulse flex-1" />
        <div className="h-10 bg-muted rounded animate-pulse flex-1" />
      </CardFooter>
    </Card>
  )
}

export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  )
}

export function BouquetGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <BouquetSkeleton key={i} />
      ))}
    </div>
  )
}
