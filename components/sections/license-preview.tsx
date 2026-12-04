"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { courses } from "@/data/licenses";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";

export function LicensePreview() {
  const t = useTranslations("licensePreview");
  const tc = useTranslations("common");
  const { t: tr } = useDataLocale();

  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="max-w-2xl"
          />
          <Button variant="outline" nativeButton={false} render={<Link href="/licenses" />}>
            {tc("viewAll")}
          </Button>
        </div>
        <RevealGroup className="section-gap grid sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((lic) => (
            <Reveal
              key={lic.id}
              variants={fadeUp}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card"
            >
              <ImageFrame
                src={lic.image}
                alt={tr(lic.imageAlt)}
                className="aspect-[16/10]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="p-4">
                <h3 className="font-display text-lg">{tr(lic.name)}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                  {tr(lic.forWhom)}
                </p>
                <Link
                  href={`/booking?course=${lic.id}`}
                  className="mt-3 inline-block text-sm font-medium text-brand hover:underline"
                >
                  {t("book")}
                </Link>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
