import { setRequestLocale } from "next-intl/server";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🌸</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            About Beky&apos;s Flower Boutique
          </h1>
        </div>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
          <p className="text-lg leading-relaxed">
            Welcome to Beky&apos;s Flower Boutique, where every bouquet is crafted with love and care. Founded with a passion for bringing beauty into people&apos;s lives, our little shop has grown into a beloved destination for flower enthusiasts.
          </p>

          <p className="text-lg leading-relaxed">
            We believe that flowers have the power to brighten any day, celebrate special moments, and express emotions words sometimes can&apos;t capture. That&apos;s why we source only the freshest blooms and arrange them with meticulous attention to detail.
          </p>

          <p className="text-lg leading-relaxed">
            Whether you&apos;re looking for a ready-made bouquet or want to create something uniquely yours, we&apos;re here to help. Our custom bouquet builder lets you become the designer, choosing every flower and color to match your vision.
          </p>

          <div className="bg-secondary/50 rounded-xl p-8 text-center mt-8">
            <p className="text-foreground font-medium italic text-xl">
              &ldquo;Every flower is a soul blossoming in nature.&rdquo;
            </p>
            <p className="text-muted-foreground mt-2">— Gerard de Nerval</p>
          </div>
        </div>
      </div>
    </div>
  );
}
