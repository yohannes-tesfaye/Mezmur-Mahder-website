"use client";

import { useTranslations } from "next-intl";
import { instructors } from "@/data/instructors";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";

export function TeamSection() {
  const t = useTranslations("team");
  const tc = useTranslations("common");
  const { t: tr } = useDataLocale();
  if (instructors.length === 0) return null;
  const lead = instructors.find((i) => i.lead) ?? instructors[0];
  const rest = instructors.filter((i) => i.id !== lead.id);

  return (
    <section className="bg-secondary/40 section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-10 max-w-2xl"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-2xl border border-border/70 bg-card lg:min-h-[420px]">
            <div className="grid h-full sm:grid-cols-2">
              <ImageFrame
                src={lead.photo}
                alt={lead.name}
                className="min-h-[260px] sm:min-h-full"
                sizes="50vw"
              />
              <div className="flex flex-col justify-end p-6">
                <p className="text-xs tracking-[0.16em] text-brand uppercase">{tr(lead.role)}</p>
                <h3 className="mt-2 font-display text-3xl">{lead.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {tc("yearsExp", { years: lead.years })}
                </p>
                <p className="mt-4 text-sm text-muted-foreground">{tr(lead.licenses)}</p>
              </div>
            </div>
          </Reveal>
          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {rest.map((ins) => (
              <Reveal key={ins.id} variants={fadeUp} className="overflow-hidden rounded-2xl border border-border/70 bg-card">
                <ImageFrame src={ins.photo} alt={ins.name} className="aspect-[4/3]" sizes="300px" />
                <div className="p-4">
                  <h3 className="font-display text-lg">{ins.name}</h3>
                  <p className="text-sm text-muted-foreground">{tr(ins.role)}</p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
