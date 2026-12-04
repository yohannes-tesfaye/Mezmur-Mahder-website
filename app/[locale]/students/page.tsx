"use client";

import { useTranslations } from "next-intl";
import { students } from "@/data/students";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";

export default function StudentsPage() {
  const t = useTranslations("studentsPage");
  const { t: tr } = useDataLocale();
  const featured = students.find((s) => s.featured) ?? students[0];
  const rest = featured ? students.filter((s) => s.id !== featured.id) : [];

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        {featured ? (
          <>
            <Reveal className="mb-6 overflow-hidden rounded-3xl border border-border/70 bg-card md:grid md:grid-cols-2">
              <ImageFrame
                src={featured.photo}
                alt={featured.firstName}
                className="aspect-[4/5] md:aspect-auto md:min-h-[420px]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="flex flex-col justify-end p-5 md:p-8">
                <p className="text-xs tracking-[0.16em] text-brand uppercase">
                  {t("featured")}
                </p>
                <h2 className="mt-2 font-display text-3xl">{featured.firstName}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t("licenseObtained")}: {tr(featured.license)}
                </p>
                <p className="mt-4 text-lg text-muted-foreground">{tr(featured.note)}</p>
              </div>
            </Reveal>
            <RevealGroup className="section-gap grid sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((s) => (
                <Reveal
                  key={s.id}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-2xl border border-border/70 bg-card"
                >
                  <div className="relative aspect-[3/4]">
                    <ImageFrame
                      src={s.photo}
                      alt={s.firstName}
                      className="absolute inset-0"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/90 via-ink/20 to-transparent p-4">
                      <h3 className="font-display text-xl text-white">{s.firstName}</h3>
                      <p className="text-sm text-white/75">{tr(s.license)}</p>
                      <p className="mt-2 text-sm text-white/85">{tr(s.note)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </>
        ) : (
          <p className="rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
            {t("empty")}
          </p>
        )}
      </div>
    </main>
  );
}
