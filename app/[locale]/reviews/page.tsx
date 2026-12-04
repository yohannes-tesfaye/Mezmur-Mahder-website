"use client";

import { useTranslations } from "next-intl";
import { reviews } from "@/data/reviews";
import { useDataLocale } from "@/lib/use-data-locale";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import { Star } from "lucide-react";

export default function ReviewsPage() {
  const t = useTranslations("reviewsPage");
  const { t: tr } = useDataLocale();

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        {reviews.length > 0 ? (
          <RevealGroup className="section-gap grid md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <Reveal
                key={r.id}
                variants={fadeUp}
                className="rounded-2xl border border-border/70 bg-card p-5"
              >
                <div className="flex gap-1 text-brand">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < r.rating ? "fill-brand" : "opacity-30"}
                    />
                  ))}
                </div>
                <p className="mt-4 text-muted-foreground">“{tr(r.text)}”</p>
                <p className="mt-4 font-medium">{r.name}</p>
                {r.role ? <p className="text-sm text-muted-foreground">{tr(r.role)}</p> : null}
              </Reveal>
            ))}
          </RevealGroup>
        ) : (
          <p className="rounded-2xl border border-border/70 bg-card p-6 text-sm text-muted-foreground">
            {t("empty")}
          </p>
        )}
      </div>
    </main>
  );
}
