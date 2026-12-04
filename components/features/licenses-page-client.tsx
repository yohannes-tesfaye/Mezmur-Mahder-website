"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { courses } from "@/data/licenses";
import { useDataLocale } from "@/lib/use-data-locale";
import { formatPrice } from "@/lib/formatters";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function LicensesPageClient() {
  const t = useTranslations("licensesPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const { t: tr, tl } = useDataLocale();
  const [openId, setOpenId] = useState<string | null>(courses[0]?.id ?? null);

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        <div className="space-y-3">
          {courses.map((lic) => {
            const open = openId === lic.id;
            const requirements = tl(lic.requirements);
            return (
              <article
                key={lic.id}
                className="overflow-hidden rounded-2xl border border-border/70 bg-card"
              >
                <button
                  type="button"
                  className="flex w-full items-center gap-3 p-3 text-left md:p-4"
                  aria-expanded={open}
                  aria-controls={`course-${lic.id}`}
                  onClick={() => setOpenId(open ? null : lic.id)}
                >
                  <div className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:block">
                    <ImageFrame
                      src={lic.image}
                      alt={tr(lic.imageAlt)}
                      className="absolute inset-0"
                      sizes="96px"
                      zoomOnHover={false}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-lg md:text-xl">{tr(lic.name)}</h2>
                    <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">
                      {tr(lic.forWhom)}
                    </p>
                  </div>
                  <div className="hidden text-right sm:block">
                    <p className="text-sm font-semibold">
                      {lic.price === null ? tc("priceOnRequest") : formatPrice(lic.price, locale)}
                    </p>
                    {lic.duration ? (
                      <p className="text-xs text-muted-foreground">{tr(lic.duration)}</p>
                    ) : null}
                  </div>
                  <ChevronDown
                    className={cn("size-5 shrink-0 transition", open && "rotate-180")}
                  />
                </button>

                {open ? (
                  <div
                    id={`course-${lic.id}`}
                    className="grid gap-4 border-t border-border/60 px-3 pb-4 pt-3 md:grid-cols-2 md:px-4"
                  >
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-medium">{t("forWhom")}: </span>
                        {tr(lic.forWhom)}
                      </p>
                      <p>
                        <span className="font-medium">{t("minAge")}: </span>
                        {lic.minAge ? t("years", { age: lic.minAge }) : t("contactForDetails")}
                      </p>
                      <p>
                        <span className="font-medium">{t("vehicles")}: </span>
                        {tr(lic.vehicles)}
                      </p>
                      <p>
                        <span className="font-medium">{t("duration")}: </span>
                        {lic.duration ? tr(lic.duration) : t("contactForDetails")}
                      </p>
                      <p>
                        <span className="font-medium">{t("price")}: </span>
                        {lic.price === null ? tc("priceOnRequest") : formatPrice(lic.price, locale)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t("requirements")}</p>
                      {requirements.length > 0 ? (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2 text-sm text-muted-foreground">{t("detailsTodo")}</p>
                      )}
                      <Button
                        className="mt-4 h-11 bg-brand text-brand-foreground hover:bg-brand/90"
                        nativeButton={false}
                        render={<Link href={`/booking?course=${lic.id}`} />}
                      >
                        {t("book")}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
