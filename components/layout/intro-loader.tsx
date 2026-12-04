"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { INTRO_STORAGE_KEY } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function IntroLoader() {
  const t = useTranslations("common");
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_STORAGE_KEY)) return;
      const raf = requestAnimationFrame(() => setShow(true));
      const timeout = window.setTimeout(
        () => {
          setShow(false);
          sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
        },
        reduced ? 200 : 1200
      );
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(timeout);
      };
    } catch {
      /* ignore */
    }
  }, [reduced]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          aria-hidden
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="font-display text-3xl tracking-tight md:text-5xl">
              {t("schoolName")}
            </p>
            <motion.div
              className="mx-auto mt-5 h-px w-24 origin-left bg-brand"
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
