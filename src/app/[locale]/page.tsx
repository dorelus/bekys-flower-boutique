import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/button";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-background to-accent/20 py-16 md:py-24 lg:py-32">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        </div>
        
        <div className="container relative mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              {t("home.heroTitle")}{" "}
              <span className="text-primary">{t("home.heroHighlight")}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("home.heroDescription")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="text-base">
                <Link href="/shop">{t("home.shopBouquets")}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/custom">{t("home.buildCustom")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("home.whyChooseUs")}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t("home.whyChooseUsSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Feature Card 1 */}
            <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl">🌸</div>
              <h3 className="text-xl font-semibold text-foreground">{t("home.freshDaily")}</h3>
              <p className="text-muted-foreground">
                {t("home.freshDailyDesc")}
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl">✨</div>
              <h3 className="text-xl font-semibold text-foreground">{t("home.customMade")}</h3>
              <p className="text-muted-foreground">
                {t("home.customMadeDesc")}
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="flex flex-col items-center text-center gap-4 p-8 rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl">🚚</div>
              <h3 className="text-xl font-semibold text-foreground">{t("home.fastDelivery")}</h3>
              <p className="text-muted-foreground">
                {t("home.fastDeliveryDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
