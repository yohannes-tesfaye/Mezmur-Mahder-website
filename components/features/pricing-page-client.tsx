"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { licenseCategories } from "@/data/licenses";
import { getNewLicensePrice, getUpgradesFrom } from "@/data/pricing";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function PricingPageClient() {
  const t = useTranslations("pricingPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr } = useDataLocale();
  const [upgradeFrom, setUpgradeFrom] = useState<string>("automobile");

  const upgrades = getUpgradesFrom(upgradeFrom as never);

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-6 max-w-2xl"
        />

        <h2 className="font-display text-fluid-h3 mb-4">{t("newLicensesTitle", { default: "New license courses" })}</h2>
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
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    className="h-10 bg-brand text-brand-foreground hover:bg-brand/90"
                    nativeButton={false}
                    render={<Link href={`/booking?license=${cat.id}`} />}
                  >
                    {t("book")}
                  </Button>
                  <Button variant="outline" className="h-10" nativeButton={false} render={<Link href="/contact" />}>
                    {t("contact")}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        <section className="mt-12">
          <h2 className="font-display text-fluid-h3 mb-2">{t("upgradeTitle", { default: "Upgrade your license" })}</h2>
          <p className="mb-4 text-sm text-muted-foreground">{t("upgradeSubtitle", { default: "Pick the license you already hold to see upgrade options (5,000–10,000 ETB)." })}</p>
          <label className="mb-4 block text-sm font-medium">
            {t("upgradeFromLabel", { default: "I already have" })}
            <select
              className="mt-1 block w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2 text-sm"
              value={upgradeFrom}
              onChange={(e) => setUpgradeFrom(e.target.value)}
            >
              {licenseCategories.map((c) => (
                <option key={c.id} value={c.id}>{tr(c.name)}</option>
              ))}
            </select>
          </label>
          {upgrades.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("noUpgrades", { default: "No upgrades listed for this category yet." })}</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {upgrades.map((u) => {
                const toCat = licenseCategories.find((c) => c.id === u.to);
                if (!toCat) return null;
                return (
                  <article key={u.id} className="rounded-2xl border border-border/70 bg-card p-5">
                    <p className="text-xs tracking-[0.14em] text-brand uppercase">{t("upgradeTo", { default: "Upgrade to" })}</p>
                    <h3 className="mt-1 font-display text-xl">{tr(toCat.name)}</h3>
                    <p className="mt-2 font-display text-lg font-semibold">
                      {formatPrice(u.minBirr, locale)} – {formatPrice(u.maxBirr, locale)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        className="h-10 bg-brand text-brand-foreground hover:bg-brand/90"
                        nativeButton={false}
                        render={<Link href={`/booking?license=${u.to}&type=upgrade&from=${u.from}`} />}
                      >
                        {t("book")}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
