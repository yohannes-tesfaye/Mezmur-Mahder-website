"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function MidCta() {
  const t = useTranslations("midCta");

  return (
    <section className="section-pad">
      <Reveal className="container-site">
        <div className="relative overflow-hidden rounded-3xl border border-brand/30 bg-brand/10 p-6 text-center md:p-10">
          <h2 className="font-display text-fluid-h2 font-semibold tracking-tight text-balance">
            {t("title")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">{t("subtitle")}</p>
          <Button
            size="lg"
            className="mt-5 h-12 bg-brand px-6 text-brand-foreground hover:bg-brand/90"
            nativeButton={false}
            render={<Link href="/booking" />}
          >
            {t("button")}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
