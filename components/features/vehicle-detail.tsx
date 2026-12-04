"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Vehicle } from "@/data/vehicles";
import { courses } from "@/data/licenses";
import { useDataLocale } from "@/lib/use-data-locale";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function VehicleDetail({
  vehicle,
  open,
  onClose,
}: {
  vehicle: Vehicle | null;
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("vehiclesPage");
  const tc = useTranslations("common");
  const { t: tr, tl } = useDataLocale();
  const reduced = useReducedMotion();
  const [imgIndex, setImgIndex] = useState(0);

  if (!vehicle) return null;
  const img = vehicle.images[imgIndex] ?? vehicle.images[0];
  const course = courses.find((c) => c.id === vehicle.courseSlug);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[75] flex items-end justify-center bg-ink/70 p-0 sm:items-center sm:p-6"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={vehicle.name}
        >
          <motion.div
            layoutId={`vehicle-card-${vehicle.id}`}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-card sm:rounded-3xl"
            initial={reduced ? false : { y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-muted">
              <Image
                src={img}
                alt={tr(vehicle.imageAlt)}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
              <Button
                variant="ghost"
                size="icon-lg"
                className="absolute top-3 right-3 bg-ink/40 text-white hover:bg-ink/60"
                onClick={onClose}
                aria-label={tc("close")}
              >
                <X />
              </Button>
              {vehicle.images.length > 1 ? (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 left-3 -translate-y-1/2 bg-ink/40 text-white"
                    onClick={() =>
                      setImgIndex(
                        (i) => (i - 1 + vehicle.images.length) % vehicle.images.length
                      )
                    }
                    aria-label={tc("previous")}
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 right-3 -translate-y-1/2 bg-ink/40 text-white"
                    onClick={() => setImgIndex((i) => (i + 1) % vehicle.images.length)}
                    aria-label={tc("next")}
                  >
                    <ChevronRight />
                  </Button>
                </>
              ) : null}
            </div>
            <div className="space-y-4 p-5 md:p-6">
              <div>
                <p className="text-xs tracking-[0.16em] text-brand uppercase">
                  {t(`filters.${vehicle.transmission}`)}
                </p>
                <h2 className="font-display text-2xl md:text-3xl">{vehicle.name}</h2>
                <p className="mt-2 text-muted-foreground">{tr(vehicle.description)}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-muted-foreground">{t("engine")}</dt>
                  <dd className="font-medium">{vehicle.engine}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("seats")}</dt>
                  <dd className="font-medium">{vehicle.seats}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("license")}</dt>
                  <dd className="font-medium">{course ? tr(course.name) : "—"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t("suits")}</dt>
                  <dd className="font-medium">{tl(vehicle.tags).join(", ")}</dd>
                </div>
              </dl>
              <Button
                className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90"
                nativeButton={false}
                render={
                  <Link
                    href={`/booking?vehicle=${vehicle.id}${vehicle.courseSlug ? `&course=${vehicle.courseSlug}` : ""}`}
                  />
                }
              >
                {t("bookVehicle")}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
