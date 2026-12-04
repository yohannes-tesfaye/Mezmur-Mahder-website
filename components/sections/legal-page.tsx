"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatDate } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";

export function LegalPage({ titleKey }: { titleKey: "privacyTitle" | "termsTitle" | "refundTitle" }) {
  const t = useTranslations("legalPage");
  const locale = useLocale();
  const updated = formatDate(new Date(), locale);

  return (
    <main className="section-pad">
      <div className="container-site max-w-3xl">
        <SectionHeading title={t(titleKey)} />
        <p className="mt-2 text-sm text-muted-foreground">{t("updated", { date: updated })}</p>
        <p className="mt-6 rounded-2xl border border-border/70 bg-card p-4 text-sm text-muted-foreground md:p-6">
          {t("empty")}
        </p>
      </div>
    </main>
  );
}
