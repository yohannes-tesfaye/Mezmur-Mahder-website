"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";

const DESKTOP_NAV = NAV_ITEMS.filter((n) =>
  ["home", "vehicles", "licenses", "pricing", "gallery", "contact"].includes(n.key)
);

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (latest > 120 && latest > prev + 4) {
      setHidden(true);
    } else if (latest < prev - 4 || latest < 80) {
      setHidden(false);
    }
  });

  return (
    <>
      {/* Mobile header — unchanged look/behavior */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/80 text-white backdrop-blur-xl lg:hidden">
        <div className="container-site flex h-16 items-center justify-between gap-3 md:h-[4.25rem]">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-brand-foreground transition group-hover:scale-105">
              MM
            </span>
            <span className="font-display text-base tracking-tight md:text-lg">
              {t("common.schoolName")}
            </span>
          </Link>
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

      {/* Desktop floating pill nav */}
      <motion.header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center px-4 pt-4 lg:flex",
          hidden && "-translate-y-[140%]"
        )}
        animate={{ y: hidden ? "-140%" : "0%" }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={cn(
            "pointer-events-auto flex w-full max-w-[1100px] items-center justify-between gap-4 rounded-pill border border-white/15 px-4 text-white shadow-lg transition-all",
            scrolled
              ? "bg-[#0a1230]/90 py-2.5 backdrop-blur-xl"
              : "bg-[#0a1230]/70 py-3 backdrop-blur-lg"
          )}
        >
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand font-display text-sm font-bold text-brand-foreground transition group-hover:scale-105">
              MM
            </span>
            <span className="font-display text-base tracking-tight">
              {t("common.schoolName")}
            </span>
          </Link>

          <nav className="flex items-center gap-1" aria-label={t("common.primaryNav")}>
            {DESKTOP_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "relative rounded-pill px-4 py-2 text-sm transition-colors",
                    active ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-pill bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{t(`nav.${item.key}`)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher className="text-white hover:bg-white/10 hover:text-white" />
            <Button
              size="sm"
              className="h-10 rounded-pill bg-brand px-5 text-brand-foreground hover:bg-brand/90"
              nativeButton={false}
              render={<Link href="/booking" />}
            >
              {t("common.bookNow")}
            </Button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
