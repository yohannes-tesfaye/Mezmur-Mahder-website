"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { vehicles } from "@/data/vehicles";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { Button } from "@/components/ui/button";
import { useDragScroll } from "@/hooks/useDragScroll";

export function VehicleCarousel() {
  const t = useTranslations("vehicleCarousel");
  const tv = useTranslations("vehiclesPage");
  const { t: tr, locale } = useDataLocale();
  const { ref: scrollerRef, onPointerDown } = useDragScroll<HTMLDivElement>();

  return (
    <section className="overflow-hidden bg-ink py-[var(--section-pad)] text-white">
      <div className="container-site mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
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
          render={<Link href="/vehicles" />}
        >
          {t("viewAll")}
        </Button>
      </div>
      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        className="no-scrollbar flex cursor-grab gap-3 overflow-x-auto px-4 pb-1 select-none active:cursor-grabbing md:gap-4 md:px-[max(1rem,calc((100vw-87.5rem)/2+2rem))] snap-x snap-mandatory"
      >
        {vehicles.map((v) => (
          <Link
            key={v.id}
            href={`/vehicles?id=${v.id}`}
            className="group relative w-[76vw] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-[360px]"
          >
            <ImageFrame
              src={v.images[0]}
              alt={tr(v.imageAlt)}
              className="aspect-[4/5] rounded-2xl"
              sizes="(max-width: 640px) 76vw, 360px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-xs tracking-[0.16em] text-brand uppercase">
                {tv(`filters.${v.transmission}`)}
              </p>
              <h3 className="mt-1 font-display text-xl">{v.name}</h3>
              <p className="line-clamp-2 text-sm text-white/70">{tr(v.tagline)}</p>
            </div>
          </Link>
        ))}
      </div>
      <span className="sr-only">{locale}</span>
    </section>
  );
}
