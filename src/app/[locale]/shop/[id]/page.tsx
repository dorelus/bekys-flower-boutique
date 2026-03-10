import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  getBouquetPresetById,
  getAllBouquetPresetIds,
} from '@/server/actions/flowers';
import { getBouquetStemCount } from '@/server/data/flowers';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { AddToCartButton } from './add-to-cart-button';
import { locales } from '@/i18n/config';

type BouquetDetailPageProps = {
  params: Promise<{ locale: string; id: string }>;
};

/** Generate static params for all bouquet presets and locales */
export async function generateStaticParams() {
  const ids = await getAllBouquetPresetIds();
  return locales.flatMap((locale) => ids.map((id) => ({ locale, id })));
}

/** Get gradient based on bouquet ID */
function getBouquetGradient(bouquetId: string): string {
  const gradients: Record<string, string> = {
    'bouquet-classic-romance': 'from-rose-400 via-red-400 to-rose-500',
    'bouquet-spring-garden': 'from-yellow-300 via-pink-300 to-green-300',
    'bouquet-elegant-orchid': 'from-purple-300 via-white to-pink-200',
  };
  return gradients[bouquetId] || 'from-rose-300 via-pink-300 to-purple-300';
}

export default async function BouquetDetailPage({
  params,
}: BouquetDetailPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const bouquet = await getBouquetPresetById(id);

  if (!bouquet) {
    notFound();
  }

  const stemCount = getBouquetStemCount(bouquet);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Link */}
      <Link
        href="/shop"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Section */}
        <div
          className={`aspect-square rounded-2xl bg-gradient-to-br ${getBouquetGradient(bouquet.id)} flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
          <span className="text-[120px] opacity-80 relative z-10">💐</span>
          <Badge className="absolute top-4 right-4 bg-background/90 text-foreground text-sm px-3 py-1">
            {stemCount} stems
          </Badge>
        </div>

        {/* Details Section */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {bouquet.name}
          </h1>

          <p className="text-lg text-muted-foreground mb-6">
            {bouquet.description}
          </p>

          <p className="text-3xl font-bold text-primary mb-8">
            ${bouquet.price.toFixed(2)}
          </p>

          {/* Included Flowers */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              What&apos;s Included
            </h2>
            <ul className="space-y-3">
              {bouquet.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌸</span>
                    <span className="font-medium">{item.flower.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{item.quantity} stems</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      @ ${item.flower.basePrice.toFixed(2)} each
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <AddToCartButton bouquet={bouquet} />
            <Link
              href={`/custom?preset=${bouquet.id}`}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8"
            >
              Customize This
            </Link>
          </div>

          {/* Extra Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground mb-2">
              Delivery Information
            </h3>
            <p className="text-sm text-muted-foreground">
              Available for same-day delivery when ordered before 2pm.
              Hand-delivered by our experienced florists with care.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
