"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronDown } from "lucide-react";

const KEYS = ["location", "different", "support"] as const;

export function Faq() {
  const t = useTranslations("faq");

  return (
    <section className="section-pad">
      <div className="container-site grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="max-w-md"
        />
        <div className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
          {KEYS.map((key) => (
            <details key={key} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-left font-medium transition hover:text-brand [&::-webkit-details-marker]:hidden">
                {t(`items.${key}.question`)}
                <ChevronDown className="size-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm text-muted-foreground">
                {t(`items.${key}.answer`)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
