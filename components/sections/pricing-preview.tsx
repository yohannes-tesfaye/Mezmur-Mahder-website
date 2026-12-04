"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { licenseCategories } from "@/data/licenses";
import { getNewLicensePrice } from "@/data/pricing";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";

export function PricingPreview() {
  const t = useTranslations("pricingPreview");
  const tp = useTranslations("pricingPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr } = useDataLocale();

  // Show a small subset on homepage
  const featuredIds = ["motorcycle", "automobile", "taxi-1", "dry-cargo-1"] as const;
  const featured = featuredIds
    .map((id) => licenseCategories.find((c) => c.id === id))
    .filter(Boolean);

  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="max-w-2xl"
          />
          <Button variant="outline" nativeButton={false} render={<Link href="/pricing" />}>
            {tc("viewAll")}
          </Button>
        </div>
        <RevealGroup className="section-gap grid sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((cat) => {
            if (!cat) return null;
            const price = getNewLicensePrice(cat.id);
            return (
              <Reveal
                key={cat.id}
                variants={fadeUp}
                className="flex flex-col rounded-2xl border border-border/70 bg-card p-4 md:p-5"
              >
                <h3 className="font-display text-xl">{tr(cat.name)}</h3>
                <p className="mt-2 font-display text-lg font-semibold">
                  {price
                    ? `${formatPrice(price.minBirr, locale)} – ${formatPrice(price.maxBirr, locale)}`
                    : tc("priceOnRequest")}
                </p>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {tr(cat.vehicleDescription)}
                </p>
                <Button
                  className="mt-5 h-10 w-full bg-brand text-brand-foreground hover:bg-brand/90"
                  nativeButton={false}
                  render={<Link href={`/booking?license=${cat.id}`} />}
                >
                  {tp("book")}
                </Button>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
