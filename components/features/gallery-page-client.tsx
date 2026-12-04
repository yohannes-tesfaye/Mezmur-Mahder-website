"use client";

import { useMemo, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { galleryItems, type GalleryCategory } from "@/data/gallery";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Lightbox } from "@/components/ui/lightbox";
import { cn } from "@/lib/utils";

const FILTERS: Array<"all" | GalleryCategory> = [
  "all",
  "students",
  "vehicles",
  "classroom",
  "exams",
];

export function GalleryPageClient() {
  const t = useTranslations("galleryPage");
  const { t: tr } = useDataLocale();
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = useMemo(
    () => (filter === "all" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-6 max-w-2xl"
        />
        <LayoutGroup>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t("eyebrow")}>
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "touch-target relative rounded-pill px-4 py-2 text-sm",
                    active ? "text-brand-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="gallery-filter"
                      className="absolute inset-0 rounded-pill bg-brand"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{t(`filters.${f}`)}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {items.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
            {filter === "students" ? t("studentsEmpty") : t("empty")}
          </p>
        ) : (
          <div className="mt-6 columns-1 gap-3 sm:columns-2 lg:columns-3">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              >
                <ImageFrame
                  src={item.src}
                  alt={tr(item.alt)}
                  className={cn("w-full", i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]")}
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </button>
            ))}
          </div>
        )}
      </div>
      <Lightbox
        items={items.map((i) => ({ src: i.src, alt: tr(i.alt) }))}
        index={index}
        open={open}
        onClose={() => setOpen(false)}
        onIndexChange={setIndex}
      />
    </main>
  );
}
