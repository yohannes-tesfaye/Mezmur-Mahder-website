"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { pricingPackages } from "@/data/pricing";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export function PricingPreview() {
  const t = useTranslations("pricingPreview");
  const tp = useTranslations("pricingPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr, tl } = useDataLocale();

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
          {pricingPackages.map((pkg) => (
            <Reveal
              key={pkg.id}
              variants={fadeUp}
              className="flex flex-col rounded-2xl border border-border/70 bg-card p-4 md:p-5"
            >
              <h3 className="font-display text-xl">{tr(pkg.name)}</h3>
              <p className="mt-2 font-display text-2xl font-semibold">
                {pkg.price === null ? (
                  <span className="text-base font-medium text-muted-foreground">
                    {tc("priceOnRequest")}
                  </span>
                ) : (
                  formatPrice(pkg.price, locale)
                )}
              </p>
              {pkg.duration ? (
                <p className="text-sm text-muted-foreground">{tr(pkg.duration)}</p>
              ) : null}
              <ul className="mt-4 flex-1 space-y-2">
                {tl(pkg.features).map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-5 h-10 w-full bg-brand text-brand-foreground hover:bg-brand/90"
                nativeButton={false}
                render={<Link href={`/booking?course=${pkg.id}`} />}
              >
                {tp("book")}
              </Button>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
