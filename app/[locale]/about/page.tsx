"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatsStrip } from "@/components/sections/stats-strip";
import { CTABand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { Mail, MapPin, Phone } from "lucide-react";

export default function AboutPage() {
  const t = useTranslations("aboutPage");
  const tc = useTranslations("common");
  const tn = useTranslations("nav");

  return (
    <main>
      <section className="section-pad">
        <div className="container-site grid gap-6 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("body")}
            className="max-w-xl"
          />
          <div className="rounded-2xl border border-border/70 bg-card p-4 md:p-6">
            <h2 className="font-display text-xl">{siteConfig.name}</h2>
            <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <a
                  href={siteConfig.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand"
                >
                  {siteConfig.address}
                </a>
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-brand">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
                nativeButton={false}
                render={<Link href="/booking" />}
              >
                {tc("bookNow")}
              </Button>
              <Button
                variant="outline"
                className="h-11"
                nativeButton={false}
                render={<Link href="/contact" />}
              >
                {tn("contact")}
              </Button>
            </div>
          </div>
        </div>
      </section>
      <StatsStrip />
      <CTABand />
    </main>
  );
}
