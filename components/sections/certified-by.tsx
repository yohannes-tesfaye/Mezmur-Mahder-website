"use client";

import { useTranslations } from "next-intl";
import { Award, BadgeCheck, ShieldCheck, GraduationCap } from "lucide-react";

const BADGES = [
  { key: "badge1", Icon: ShieldCheck },
  { key: "badge2", Icon: BadgeCheck },
  { key: "badge3", Icon: Award },
  { key: "badge4", Icon: GraduationCap },
] as const;

export function CertifiedBy() {
  const t = useTranslations("certified");

  return (
    <section className="border-t border-border/70">
      <div className="container-site py-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            {t("title")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {BADGES.map(({ key, Icon }) => (
              <div
                key={key}
                className="flex h-11 items-center gap-2 rounded-xl border border-border/70 bg-card px-3 text-muted-foreground"
                aria-label={t(key)}
              >
                <Icon className="size-4 text-brand" aria-hidden="true" />
                <span className="text-xs font-medium tracking-wide">{t(key)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
