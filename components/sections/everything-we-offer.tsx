"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { fadeUp } from "@/lib/motion";
import {
  GraduationCap,
  Car,
  Wallet,
  HelpCircle,
  BookOpen,
  Users,
  Images,
  Star,
  Phone,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TILES = [
  { key: "licenses", href: "/licenses", icon: GraduationCap, badgeKey: null },
  { key: "vehicles", href: "/vehicles", icon: Car, badgeKey: null },
  { key: "pricing", href: "/pricing", icon: Wallet, badgeKey: null },
  { key: "quiz", href: "/quiz", icon: HelpCircle, badgeKey: "freePractice" },
  { key: "readOnline", href: "/read-online", icon: BookOpen, badgeKey: "freePdf" },
  { key: "classroom", href: "/classroom", icon: Users, badgeKey: null },
  { key: "gallery", href: "/gallery", icon: Images, badgeKey: null },
  { key: "reviews", href: "/reviews", icon: Star, badgeKey: null },
  { key: "contact", href: "/contact", icon: Phone, badgeKey: null },
] as const;

export function EverythingWeOffer() {
  const t = useTranslations("everythingOffer");

  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        <RevealGroup className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Reveal
                key={tile.key}
                variants={fadeUp}
                className="group relative flex flex-col rounded-2xl border border-border/70 bg-card p-5 transition hover:border-brand/50 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="size-5" />
                  </span>
                  {tile.badgeKey ? (
                    <span className="rounded-full bg-brand/20 px-2.5 py-1 text-xs font-medium text-foreground">
                      {t(`badges.${tile.badgeKey}`)}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-display text-lg">{t(`items.${tile.key}.title`)}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                  {t(`items.${tile.key}.promise`)}
                </p>
                <Link
                  href={tile.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand"
                >
                  {t("learnMore")}
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
