"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function QuizTeaser() {
  const t = useTranslations("quizTeaser");

  return (
    <section className="section-pad bg-secondary/30">
      <div className="container-site grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
          <div className="mt-4 rounded-xl border border-border/70 bg-card p-4 text-sm">
            <p className="mb-2 text-xs tracking-[0.14em] text-muted-foreground uppercase">
              {t("sampleLabel")}
            </p>
            <p className="font-medium">{t("sampleQuestion")}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <span className="rounded-lg border border-border/70 px-3 py-2">{t("sampleOptA")}</span>
              <span className="rounded-lg border border-border/70 px-3 py-2">{t("sampleOptB")}</span>
              <span className="rounded-lg border border-brand/60 bg-brand/10 px-3 py-2">{t("sampleOptC")}</span>
              <span className="rounded-lg border border-border/70 px-3 py-2">{t("sampleOptD")}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button className="h-12 bg-brand text-brand-foreground hover:bg-brand/90" nativeButton={false} render={<Link href="/quiz" />}>
            {t("start")}
          </Button>
          <Button variant="outline" className="h-12" nativeButton={false} render={<Link href="/practice" />}>
            {t("practice")}
            <ArrowRight className="ml-1 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
