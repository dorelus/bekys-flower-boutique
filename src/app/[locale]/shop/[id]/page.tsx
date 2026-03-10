import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import {
  getBouquetPresetById,
  getAllBouquetPresetIds,
} from '@/server/actions/flowers';
import { getBouquetStemCount } from '@/server/data/flowers';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { AddToCartButton } from './add-to-cart-button';
import { locales } from '@/i18n/config';
import { formatPrice } from '@/lib/format';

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

  const t = await getTranslations();
  const bouquet = await getBouquetPresetById(id);

  if (!bouquet) {
    notFound();
  }

  const stemCount = getBouquetStemCount(bouquet);
  const bouquetName = t(`products.bouquets.${bouquet.id}.name`);
  const bouquetDesc = t(`products.bouquets.${bouquet.id}.description`);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Link */}
      <Link
        href="/shop"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t('shop.backToShop')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Section */}
        <div
          className={`aspect-square rounded-2xl bg-gradient-to-br ${getBouquetGradient(bouquet.id)} flex items-center justify-center relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
          <span className="text-[120px] opacity-80 relative z-10">💐</span>
          <Badge className="absolute top-4 right-4 bg-background/90 text-foreground text-sm px-3 py-1">
            {t('shop.stems', { count: stemCount })}
          </Badge>
        </div>

        {/* Details Section */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {bouquetName}
          </h1>

          <p className="text-lg text-muted-foreground mb-6">
            {bouquetDesc}
          </p>

          <p className="text-3xl font-bold text-primary mb-8">
            {formatPrice(bouquet.price)}
          </p>

          {/* Included Flowers */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              {t('shop.whatsIncluded')}
            </h2>
            <ul className="space-y-3">
              {bouquet.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌸</span>
                    <span className="font-medium">{t(`products.flowers.${item.flower.id}.name`)}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{t('shop.stems', { count: item.quantity })}</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      @ {formatPrice(item.flower.basePrice)} each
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
              {t('shop.customizeThis')}
            </Link>
          </div>

          {/* Extra Info */}
          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground mb-2">
              {t('shop.deliveryInfo')}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t('shop.deliveryDesc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
