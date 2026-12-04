"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";

export default function BlogsPage() {
  const t = useTranslations("blogsPage");

  return (
    <main className="section-pad">
      <div className="container-site max-w-3xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <p className="mt-6 rounded-2xl border border-border/70 bg-card p-4 text-sm text-muted-foreground md:p-6">
          {t("empty")}
        </p>
      </div>
    </main>
  );
}
