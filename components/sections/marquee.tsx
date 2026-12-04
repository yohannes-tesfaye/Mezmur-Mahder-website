"use client";

import { useTranslations } from "next-intl";

export function Marquee() {
  const t = useTranslations("marquee");
  const items = [
    t("carManual"),
    t("trust1"),
    t("carAuto"),
    t("trust2"),
    t("bike"),
    t("trust3"),
    t("scooter"),
    t("trust4"),
  ];

  return (
    <section
      aria-label={t("trust1")}
      className="overflow-hidden border-y border-border/70 bg-brand py-2.5 text-brand-foreground"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center gap-8"
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-8 text-sm font-medium">
                {item}
                <span className="size-1.5 rounded-full bg-brand-foreground/40" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
