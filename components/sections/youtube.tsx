"use client";

import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export function YouTubeBlock() {
  const t = useTranslations("youtube");

  return (
    <section className="bg-ink py-[var(--section-pad)] text-white">
      <div className="container-site grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            light
            className="max-w-md"
          />
          <Button
            variant="outline"
            className="mt-5 h-11 border-white/25 bg-transparent text-white hover:bg-white/10"
            nativeButton={false}
            render={<a href={siteConfig.youtube} target="_blank" rel="noreferrer" />}
          >
            <ExternalLink className="size-4" />
            {t("watch")}
          </Button>
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          <iframe
            className="h-full w-full"
            src={siteConfig.youtubeEmbed}
            title={t("videoTitle")}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
