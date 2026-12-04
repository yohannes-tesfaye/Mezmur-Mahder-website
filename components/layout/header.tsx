"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const DESKTOP_NAV = NAV_ITEMS.filter((n) =>
  ["home", "vehicles", "licenses", "pricing", "gallery", "contact"].includes(n.key)
);

export function Header() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/80 text-white backdrop-blur-xl">
        <div className="container-site flex h-16 items-center justify-between gap-3 md:h-[4.25rem]">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-brand-foreground transition group-hover:scale-105">
              MM
            </span>
            <span className="font-display text-base tracking-tight md:text-lg">
              {t("common.schoolName")}
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t("common.primaryNav")}>
            {DESKTOP_NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm text-white/75 transition hover:bg-white/5 hover:text-white"
                )}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block">
              <LanguageSwitcher className="text-white hover:bg-white/10 hover:text-white" />
            </div>
            <Button
              size="sm"
              className="hidden h-10 bg-brand px-4 text-brand-foreground hover:bg-brand/90 sm:inline-flex"
              nativeButton={false}
              render={<Link href="/booking" />}
            >
              {t("common.bookNow")}
            </Button>
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-white hover:bg-white/10 lg:hidden"
              onClick={() => setOpen(true)}
              aria-label={t("nav.menu")}
              aria-expanded={open}
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
