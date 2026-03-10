import { Suspense } from 'react';
import { Link } from '@/i18n/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getFlowers, getCategories, getBouquetPresets } from '@/server/actions/flowers';
import { BouquetCard } from '@/components/shop/bouquet-card';
import { FlowerCard } from '@/components/shop/flower-card';
import { FilterControls } from '@/components/shop/filter-controls';
import {
  ProductGridSkeleton,
  BouquetGridSkeleton,
} from '@/components/shop/product-skeleton';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import type { FlowerFilters } from '@/types/flower';

type ShopPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    category?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
};

export default async function ShopPage({ params, searchParams }: ShopPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const searchParamsResolved = await searchParams;
  const categories = await getCategories();

  // Build filters from search params
  const filters: FlowerFilters = {
    categorySlug: searchParamsResolved.category,
    sort: searchParamsResolved.sort as FlowerFilters['sort'],
    minPrice: searchParamsResolved.minPrice ? parseFloat(searchParamsResolved.minPrice) : undefined,
    maxPrice: searchParamsResolved.maxPrice ? parseFloat(searchParamsResolved.maxPrice) : undefined,
  };

  const [flowers, bouquetPresets] = await Promise.all([
    getFlowers(filters),
    getBouquetPresets(),
  ]);

  // Filter bouquets is not implemented in sample data, but we show all
  const hasFilters =
    searchParamsResolved.category || searchParamsResolved.minPrice || searchParamsResolved.maxPrice;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Our Collection
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Discover our beautiful selection of fresh flowers and handcrafted
          bouquets. Each arrangement is made with love and care to brighten your
          special moments.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar / Filters */}
        <aside className="md:w-64 shrink-0">
          <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded" />}>
            <FilterControls categories={categories} />
          </Suspense>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Preset Bouquets Section - only show when no category filter */}
          {!searchParamsResolved.category && (
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="text-3xl">💐</span>
                Preset Bouquets
              </h2>
              <Suspense fallback={<BouquetGridSkeleton />}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bouquetPresets.map((bouquet) => (
                    <BouquetCard key={bouquet.id} bouquet={bouquet} />
                  ))}
                </div>
              </Suspense>
            </section>
          )}

          {/* Individual Flowers Section */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="text-3xl">🌸</span>
              Individual Flowers
            </h2>
            <Suspense fallback={<ProductGridSkeleton />}>
              {flowers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {flowers.map((flower) => (
                    <FlowerCard key={flower.id} flower={flower} />
                  ))}
                </div>
              ) : (
                <EmptyState hasFilters={!!hasFilters} />
              )}
            </Suspense>
          </section>
        </main>
      </div>
    </div>
  );
}

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="text-center py-16 px-4">
      <div className="text-6xl mb-4">🌷</div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        No flowers match your filters
      </h3>
      <p className="text-muted-foreground mb-6">
        Try adjusting your search criteria to find what you&apos;re looking for.
      </p>
      {hasFilters && (
        <Button asChild variant="outline">
          <Link href="/shop">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Filters
          </Link>
        </Button>
      )}
    </div>
  );
}
