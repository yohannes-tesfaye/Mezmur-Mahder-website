"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { vehicles, type Transmission } from "@/data/vehicles";
import { useDataLocale } from "@/lib/use-data-locale";
import { VehicleFilter } from "@/components/features/vehicle-filter";
import { VehicleDetail } from "@/components/features/vehicle-detail";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup } from "@/components/ui/reveal";

export function VehiclesPageClient() {
  const t = useTranslations("vehiclesPage");
  const { t: tr } = useDataLocale();
  const search = useSearchParams();
  const [filter, setFilter] = useState<"all" | Transmission>("all");
  const [selectedId, setSelectedId] = useState<string | null | undefined>(undefined);

  const queryId = search.get("id");
  const activeId = selectedId === undefined ? queryId : selectedId;
  const selected = activeId ? vehicles.find((v) => v.id === activeId) ?? null : null;

  const filtered = useMemo(
    () => (filter === "all" ? vehicles : vehicles.filter((v) => v.transmission === filter)),
    [filter]
  );

  const labels = {
    all: t("filters.all"),
    manual: t("filters.manual"),
    automatic: t("filters.automatic"),
    motorbike: t("filters.motorbike"),
    other: t("filters.other"),
  };

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-6 max-w-2xl"
        />
        <VehicleFilter
          value={filter}
          onChange={setFilter}
          labels={labels}
          label={t("filterLabel")}
        />
        <LayoutGroup>
          <RevealGroup className="section-gap mt-6 grid sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v) => (
              <motion.button
                key={v.id}
                layout
                layoutId={`vehicle-card-${v.id}`}
                type="button"
                onClick={() => setSelectedId(v.id)}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card text-left"
              >
                <ImageFrame
                  src={v.images[0]}
                  alt={tr(v.imageAlt)}
                  className="aspect-[4/3]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-4">
                  <p className="text-xs tracking-[0.14em] text-brand uppercase">
                    {t(`filters.${v.transmission}`)}
                  </p>
                  <h3 className="mt-1 font-display text-lg">{v.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {tr(v.tagline)}
                  </p>
                </div>
              </motion.button>
            ))}
          </RevealGroup>
        </LayoutGroup>
        {filtered.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">{t("empty")}</p>
        ) : null}
      </div>
      <VehicleDetail
        vehicle={selected}
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
      />
    </main>
  );
}
