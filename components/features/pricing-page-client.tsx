"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { pricingPackages, type PricingCategory } from "@/data/pricing";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const CATS: PricingCategory[] = ["car-manual", "car-auto", "bike", "scooter"];

export function PricingPageClient() {
  const t = useTranslations("pricingPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr, tl } = useDataLocale();
  const [cat, setCat] = useState<PricingCategory>("car-manual");

  const pkgs = useMemo(() => pricingPackages.filter((p) => p.category === cat), [cat]);

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-6 max-w-2xl"
        />
        <LayoutGroup>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("filterLabel")}>
            {CATS.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCat(c)}
                  className={cn(
                    "touch-target relative rounded-pill px-4 py-2 text-sm",
                    active ? "text-brand-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="pricing-cat"
                      className="absolute inset-0 rounded-pill bg-brand"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{t(`categories.${c}`)}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {pkgs.map((pkg) => (
            <motion.article
              key={pkg.id}
              layout
              className="rounded-2xl border border-border/70 bg-card p-5 md:p-6"
            >
              <h2 className="font-display text-xl">{tr(pkg.name)}</h2>
              <p className="mt-2 font-display text-3xl font-semibold">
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
              {pkg.todoPrice || pkg.todoDuration ? (
                <p className="mt-2 rounded-lg bg-muted/60 p-2 text-xs text-muted-foreground">
                  {t("priceTodo")}
                </p>
              ) : null}
              <ul className="mt-4 space-y-2">
                {tl(pkg.features).map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-col gap-2">
                <Button
                  className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
                  nativeButton={false}
                  render={<Link href={`/booking?course=${pkg.id}`} />}
                >
                  {t("book")}
                </Button>
                <Button
                  variant="outline"
                  className="h-11"
                  nativeButton={false}
                  render={<Link href="/contact" />}
                >
                  {t("contact")}
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
}
