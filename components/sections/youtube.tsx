"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ExternalLink, Play } from "lucide-react";

export function YouTubeBlock() {
  const t = useTranslations("youtube");
  const [playing, setPlaying] = useState(false);
  const embedSrc = `${siteConfig.youtubeEmbed}${siteConfig.youtubeEmbed.includes("?") ? "&" : "?"}autoplay=1`;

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
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
          {playing ? (
            <iframe
              className="h-full w-full"
              src={embedSrc}
              title={t("videoTitle")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex h-full w-full items-center justify-center bg-gradient-to-br from-ink via-[#1a2235] to-brand/20 text-left"
              aria-label={t("playVideo")}
            >
              <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:24px_24px]" />
              <div className="relative flex flex-col items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg transition-transform duration-300 group-hover:scale-105 md:size-20">
                  <Play className="ml-1 size-7 fill-current md:size-8" />
                </span>
                <span className="text-sm font-medium tracking-wide text-white/85">{t("playVideo")}</span>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
