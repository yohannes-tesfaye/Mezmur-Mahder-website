"use client";

import { useTranslations } from "next-intl";

export function CertifiedBy() {
  const t = useTranslations("certified");

  return (
    <section className="border-t border-border/70">
      <div className="container-site py-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {t("title")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                role="img"
                aria-label={t("logoAlt", { index })}
                className="flex h-10 w-28 items-center justify-center rounded-lg border border-dashed border-border/80 bg-muted/40"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
