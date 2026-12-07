"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { readOnlineItems } from "@/data/read-online";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Button } from "@/components/ui/button";
import { PdfReader } from "@/components/features/pdf-reader";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";

export default function ReadOnlinePage() {
  const t = useTranslations("libraryPage");
  const tc = useTranslations("common");
  const { t: tr } = useDataLocale();
  const [active, setActive] = useState<(typeof readOnlineItems)[number] | null>(null);

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        {active ? (
          <div className="mb-8">
            <PdfReader
              src={active.pdf}
              title={tr(active.title)}
              onClose={() => setActive(null)}
            />
            {active.samplePdf ? (
              <p className="mt-2 text-xs text-muted-foreground">{t("sampleNote")}</p>
            ) : null}
          </div>
        ) : null}
        <RevealGroup className="section-gap grid sm:grid-cols-2 lg:grid-cols-3">
          {readOnlineItems.map((item) => (
            <Reveal
              key={item.id}
              variants={fadeUp}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card"
            >
              <ImageFrame
                src={item.cover}
                alt={tr(item.title)}
                className="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="p-4">
                <h2 className="font-display text-lg">{tr(item.title)}</h2>
                <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">
                  {tr(item.description)}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("pagesCount", { count: item.pages })}
                </p>
                {item.samplePdf ? (
                  <p className="mt-1 text-xs text-brand/80">{t("sampleNote")}</p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    className="h-10 bg-brand text-brand-foreground hover:bg-brand/90"
                    onClick={() => setActive(item)}
                  >
                    {t("openReader")}
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10"
                    nativeButton={false}
                    render={<a href={item.pdf} download />}
                  >
                    {tc("download")}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </main>
  );
}
