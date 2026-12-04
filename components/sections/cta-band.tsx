"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CTABand() {
  const t = useTranslations("ctaBand");

  return (
    <section className="relative overflow-hidden bg-brand section-pad text-brand-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -right-10 -bottom-20 size-72 rounded-full bg-ink/20 blur-2xl" />
      </div>
      <Reveal className="container-site relative text-center">
        <h2 className="font-display text-fluid-h1 font-semibold tracking-tight text-balance">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-foreground/80">{t("subtitle")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            size="lg"
            className="h-12 bg-ink px-6 text-white hover:bg-ink/90"
            nativeButton={false}
            render={<Link href="/booking" />}
          >
            {t("book")}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-brand-foreground/30 bg-transparent px-6 text-brand-foreground hover:bg-brand-foreground/10"
            nativeButton={false}
            render={<Link href="/contact" />}
          >
            {t("contact")}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
