"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { licenseCategories, LICENSE_GENERAL_RULES } from "@/data/licenses";
import { getNewLicensePrice } from "@/data/pricing";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function LicensesPageClient() {
  const t = useTranslations("licensesPage");
  const tp = useTranslations("pricingPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr } = useDataLocale();

  const rules = LICENSE_GENERAL_RULES.bullets[locale as keyof typeof LICENSE_GENERAL_RULES.bullets] ?? LICENSE_GENERAL_RULES.bullets.en;

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-6 max-w-2xl"
        />

        <div className="mb-8 rounded-2xl border border-border/70 bg-card p-4 md:p-6">
          <h2 className="font-display text-lg">{t("rulesTitle", { default: "General rules (summary)" })}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {licenseCategories.map((cat) => {
            const price = getNewLicensePrice(cat.id);
            return (
              <article key={cat.id} className="rounded-2xl border border-border/70 bg-card p-5">
                <h3 className="font-display text-xl">{tr(cat.name)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{tr(cat.vehicleDescription)}</p>
                <p className="mt-3 font-display text-lg font-semibold">
                  {price
                    ? `${formatPrice(price.minBirr, locale)} – ${formatPrice(price.maxBirr, locale)}`
                    : tc("priceOnRequest")}
                </p>
                {cat.upgradeTargets.length > 0 ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t("upgradesTo", { default: "Can upgrade to" })}:{" "}
                    {cat.upgradeTargets
                      .map((id) => tr(licenseCategories.find((c) => c.id === id)?.name ?? { en: id, am: id, om: id, ti: id }))
                      .join(", ")}
                  </p>
                ) : null}
                <Button
                  className="mt-4 h-10 bg-brand text-brand-foreground hover:bg-brand/90"
                  nativeButton={false}
                  render={<Link href={`/booking?license=${cat.id}`} />}
                >
                  {t("book")}
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
