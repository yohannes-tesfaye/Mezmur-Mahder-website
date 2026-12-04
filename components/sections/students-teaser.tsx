"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { students } from "@/data/students";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";

export function StudentsTeaser() {
  const t = useTranslations("studentsPage");
  const tc = useTranslations("common");
  const { t: tr } = useDataLocale();
  if (students.length === 0) return null;

  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="max-w-2xl"
          />
          <Button variant="outline" nativeButton={false} render={<Link href="/students" />}>
            {tc("viewAll")}
          </Button>
        </div>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {students.slice(0, 4).map((s) => (
            <Reveal key={s.id} variants={fadeUp} className="group overflow-hidden rounded-2xl border border-border/70 bg-card">
              <div className="relative aspect-[3/4]">
                <ImageFrame src={s.photo} alt={s.firstName} className="absolute inset-0" sizes="300px" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-90 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="font-display text-xl">{s.firstName}</h3>
                  <p className="text-sm text-white/75">{tr(s.license)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
