"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { NAV_ITEMS, FOOTER_LINKS } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Button } from "@/components/ui/button";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-24 right-0 size-80 rounded-full bg-brand/20 blur-3xl" />
      </div>
      <div className="container-site relative section-pad pb-24 md:pb-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-brand-foreground">
                MM
              </span>
              <span className="font-display text-lg">{t("common.schoolName")}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/65">{t("footer.description")}</p>
            <div className="mt-4">
              <p className="mb-2 text-xs tracking-[0.16em] text-white/45 uppercase">
                {t("common.language")}
              </p>
              <LanguageSwitcher variant="list" className="max-w-xs text-white" />
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg">{t("footer.quickLinks")}</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="transition hover:text-brand">
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg">{t("footer.courses")}</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>
                <Link href="/licenses" className="hover:text-brand">
                  {t("footer.courseManual")}
                </Link>
              </li>
              <li>
                <Link href="/licenses" className="hover:text-brand">
                  {t("footer.courseAuto")}
                </Link>
              </li>
              <li>
                <Link href="/licenses" className="hover:text-brand">
                  {t("footer.courseBike")}
                </Link>
              </li>
              <li>
                <Link href="/licenses" className="hover:text-brand">
                  {t("footer.courseScooter")}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-brand">
                  {t("nav.pricing")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg">{t("footer.contact")}</h3>
            <ul className="mt-3 space-y-3 text-sm text-white/70">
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
                <span>{siteConfig.address}</span>
              </li>
            </ul>
            <a
              href={siteConfig.youtube}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm text-white/70 hover:text-brand"
            >
              {t("footer.youtube")}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-5">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/55">
            {FOOTER_LINKS.filter((item) =>
              ["blogs", "privacy", "terms", "refund"].includes(item.key)
            ).map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="transition hover:text-brand">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-white/45">
              {t("footer.copyright", { year, name: t("common.schoolName") })}
            </p>
            <Button
              variant="outline"
              size="sm"
              className="border-white/20 bg-transparent text-white hover:bg-white/10"
              onClick={scrollTop}
            >
              <ArrowUp className="size-4" />
              {t("footer.backToTop")}
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
