import { getTranslations, setRequestLocale } from "next-intl/server";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🌸</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            {t("about.title")}
          </h1>
        </div>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
          <p className="text-lg leading-relaxed">
            {t("about.paragraph1")}
          </p>

          <p className="text-lg leading-relaxed">
            {t("about.paragraph2")}
          </p>

          <p className="text-lg leading-relaxed">
            {t("about.paragraph3")}
          </p>

          <div className="bg-secondary/50 rounded-xl p-8 text-center mt-8">
            <p className="text-foreground font-medium italic text-xl">
              &ldquo;{t("about.quote")}&rdquo;
            </p>
            <p className="text-muted-foreground mt-2">{t("about.quoteAttribution")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
