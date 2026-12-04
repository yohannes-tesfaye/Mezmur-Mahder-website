"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { staggerFast, fadeUp, reducedMotionVariants } from "@/lib/motion";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations();
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col bg-ink text-white"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={t("nav.menu")}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <p className="font-display text-lg">{t("common.schoolName")}</p>
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-white hover:bg-white/10"
              onClick={onClose}
              aria-label={t("common.close")}
            >
              <X />
            </Button>
          </div>
          <motion.nav
            className="flex flex-1 flex-col gap-1 px-4 pt-4"
            variants={reduced ? reducedMotionVariants(staggerFast) : staggerFast}
            initial="hidden"
            animate="visible"
          >
            {NAV_ITEMS.map((item) => (
              <motion.div key={item.key} variants={reduced ? reducedMotionVariants(fadeUp) : fadeUp}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="touch-target block border-b border-white/10 py-3 font-display text-2xl tracking-tight"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
          <div className="space-y-4 border-t border-white/10 p-4 pb-8">
            <p className="text-sm text-white/60">{t("common.language")}</p>
            <div className="rounded-xl bg-white/5 p-2">
              <LanguageSwitcher variant="list" />
            </div>
            <Button
              size="lg"
              className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90"
              nativeButton={false}
              render={<Link href="/booking" onClick={onClose} />}
            >
              {t("common.bookNow")}
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
