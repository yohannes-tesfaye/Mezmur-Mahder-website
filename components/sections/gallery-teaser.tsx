"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { galleryItems } from "@/data/gallery";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GalleryTeaser() {
  const t = useTranslations("galleryTeaser");
  const tc = useTranslations("common");
  const { t: tr } = useDataLocale();
  const items = galleryItems.slice(0, 6);

  return (
    <section className="bg-ink py-[var(--section-pad)] text-white">
      <div className="container-site">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            light
            className="max-w-2xl"
          />
          <Button
            variant="outline"
            className="border-white/25 bg-transparent text-white hover:bg-white/10"
            nativeButton={false}
            render={<Link href="/gallery" />}
          >
            {tc("viewAll")}
          </Button>
        </div>
        <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {items.map((item, i) => (
            <Reveal
              key={item.id}
              variants={fadeUp}
              className={cn(
                "overflow-hidden rounded-2xl",
                i === 0 && "md:col-span-2 md:row-span-2",
                i === 3 && "md:col-span-2"
              )}
            >
              <ImageFrame
                src={item.src}
                alt={tr(item.alt)}
                className={cn(
                  "h-full min-h-[140px]",
                  i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-[4/3]"
                )}
                sizes="(max-width:768px) 50vw, 25vw"
              />
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
