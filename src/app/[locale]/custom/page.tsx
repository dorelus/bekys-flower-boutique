import { Suspense } from 'react'
import { setRequestLocale } from 'next-intl/server';
import { CustomBouquetBuilder } from './builder-client'

export const metadata = {
  title: 'Custom Bouquet Builder | Beky\'s Flower Boutique',
  description: 'Design your own perfect bouquet. Choose your favorite flowers, colors, and packaging.',
}

type CustomPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function CustomPage({ params }: CustomPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<BuilderSkeleton />}>
      <CustomBouquetBuilder />
    </Suspense>
  )
}

function BuilderSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="h-10 bg-muted animate-pulse rounded w-80 mx-auto mb-2" />
      <div className="h-6 bg-muted animate-pulse rounded w-96 mx-auto mb-8" />
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-10 bg-muted animate-pulse rounded" />
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-8 w-20 bg-muted animate-pulse rounded" />
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-40 bg-muted animate-pulse rounded" />
            ))}
          </div>
        </div>
        <div>
          <div className="h-96 bg-muted animate-pulse rounded" />
        </div>
      </div>
    </div>
  )
}
