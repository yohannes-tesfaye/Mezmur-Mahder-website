"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { reviews } from "@/data/reviews";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ReviewsCarousel() {
  const t = useTranslations("reviewsCarousel");
  const tc = useTranslations("common");
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const { t: tr } = useDataLocale();
  if (reviews.length === 0) return null;
  const review = reviews[index % reviews.length];

  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} className="max-w-2xl" />
          <Button variant="outline" nativeButton={false} render={<Link href="/reviews" />}>
            {tc("viewAll")}
          </Button>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-6 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={reduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex gap-1 text-brand">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={i < review.rating ? "fill-brand" : "opacity-30"} size={18} />
                ))}
              </div>
              <p className="mt-5 max-w-3xl font-display text-2xl leading-snug text-balance md:text-3xl">
                “{tr(review.text)}”
              </p>
              <p className="mt-6 font-medium">{review.name}</p>
              {review.role ? <p className="text-sm text-muted-foreground">{tr(review.role)}</p> : null}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-2">
            <Button
              variant="outline"
              size="icon-lg"
              aria-label={tc("previous")}
              onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label={tc("next")}
              onClick={() => setIndex((i) => (i + 1) % reviews.length)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
