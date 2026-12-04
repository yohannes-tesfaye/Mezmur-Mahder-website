"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/features/contact-form";
import { siteConfig } from "@/lib/site-config";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const MapView = dynamic(() => import("@/components/features/map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => <div className="h-full min-h-[320px] animate-pulse rounded-2xl bg-muted" />,
});

export default function ContactPage() {
  const t = useTranslations("contactPage");
  const tc = useTranslations("common");

  return (
    <main className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        <div className="section-gap grid lg:grid-cols-2">
          <ContactForm />
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/70 bg-card p-4 md:p-5">
              <h2 className="font-display text-xl">{t("details")}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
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
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                  <span>
                    <span className="sr-only">{t("address")}: </span>
                    {siteConfig.address}
                  </span>
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  className="h-11"
                  variant="outline"
                  nativeButton={false}
                  render={<a href={`tel:${siteConfig.phone}`} />}
                >
                  {t("callNow")}
                </Button>
                <Button
                  className="h-11"
                  variant="outline"
                  nativeButton={false}
                  render={<a href={`mailto:${siteConfig.email}`} />}
                >
                  {t("emailNow")}
                </Button>
                <Button
                  className="h-11"
                  variant="outline"
                  nativeButton={false}
                  render={<a href={siteConfig.mapLink} target="_blank" rel="noreferrer" />}
                >
                  {tc("openInMaps")}
                </Button>
              </div>
            </div>
            <h2 className="font-display text-xl">{t("map")}</h2>
            <MapView className="h-[320px] overflow-hidden rounded-2xl border border-border/70" />
          </div>
        </div>
      </div>
    </main>
  );
}
