"use client";

import { useTranslations } from "next-intl";
import { instructors } from "@/data/instructors";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";

const HERO_IMG = "/images/gallery/gallery-8.jpg";

export default function ClassroomPage() {
  const t = useTranslations("classroomPage");
  const { t: tr } = useDataLocale();

  return (
    <main>
      <section className="relative min-h-[38svh] overflow-hidden bg-ink text-white">
        <ImageFrame
          src={HERO_IMG}
          alt={t("title")}
          className="absolute inset-0"
          priority
          zoomOnHover={false}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/70" />
        <div className="container-site relative flex min-h-[38svh] items-end pb-10 pt-24">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            light
            className="max-w-2xl"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site section-gap grid lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-fluid-h3">{t("scheduleTitle")}</h2>
            <ul className="mt-4 space-y-2.5 text-muted-foreground">
              <li className="rounded-xl border border-border/70 bg-card p-3.5">
                {t("schedule.mon")}
              </li>
              <li className="rounded-xl border border-border/70 bg-card p-3.5">
                {t("schedule.thu")}
              </li>
              <li className="rounded-xl border border-border/70 bg-card p-3.5">
                {t("schedule.sat")}
              </li>
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="font-display text-fluid-h3">{t("taughtTitle")}</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {(["signs", "priority", "safety", "docs"] as const).map((k) => (
                <li
                  key={k}
                  className="rounded-xl border border-border/70 bg-secondary/40 p-3.5 text-sm"
                >
                  {t(`taught.${k}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {instructors.length > 0 ? (
        <section className="bg-secondary/30 section-pad">
          <div className="container-site">
            <h2 className="font-display text-fluid-h3">{t("instructorsTitle")}</h2>
            <RevealGroup className="section-gap mt-5 grid sm:grid-cols-2 lg:grid-cols-4">
              {instructors.map((ins) => (
                <Reveal
                  key={ins.id}
                  variants={fadeUp}
                  className="overflow-hidden rounded-2xl border border-border/70 bg-card"
                >
                  <ImageFrame
                    src={ins.photo}
                    alt={ins.name}
                    className="aspect-[4/3]"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="p-4">
                    <h3 className="font-display text-lg">{ins.name}</h3>
                    <p className="text-sm text-muted-foreground">{tr(ins.role)}</p>
                  </div>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      <section className="section-pad">
        <div className="container-site section-gap grid md:grid-cols-2">
          <Reveal className="rounded-2xl border border-border/70 bg-card p-5">
            <h2 className="font-display text-xl">{t("examsTitle")}</h2>
            <p className="mt-2.5 text-muted-foreground">{t("examsBody")}</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-border/70 bg-card p-5">
            <h2 className="font-display text-xl">{t("testDayTitle")}</h2>
            <p className="mt-2.5 text-muted-foreground">{t("testDayBody")}</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
