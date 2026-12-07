"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ChevronDown } from "lucide-react";

const HERO_IMG = "/images/hero.jpg";

export function Hero() {
  const t = useTranslations("hero");
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "14%"]);
  const yFg = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-6%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0.45]);

  const title = t("title");
  const accent = t("titleAccent");
  const accentIndex = accent && title.includes(accent) ? title.lastIndexOf(accent) : -1;
  const head = accentIndex >= 0 ? title.slice(0, accentIndex).trimEnd() : title;
  const tail = accentIndex >= 0 ? title.slice(accentIndex) : "";

  return (
    <section
      ref={ref}
      className="relative min-h-[85svh] overflow-hidden bg-ink text-white"
    >
      <motion.div className="absolute inset-0" style={{ y: yBg }}>
        <Image
          src={HERO_IMG}
          alt={t("imageAlt")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10 md:from-ink/75 md:via-ink/35 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/10" />

      <motion.div
        className="relative z-10 flex min-h-[85svh] flex-col justify-end pb-20 pt-24 md:justify-center md:pb-16"
        style={{ y: yFg, opacity }}
      >
        <div className="container-site max-w-3xl">
          <motion.p
            className="mb-3 text-fluid-caption font-semibold tracking-[0.18em] text-brand uppercase drop-shadow-sm"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {t("eyebrow")}
          </motion.p>
          <h1 className="font-display text-display font-semibold tracking-tight text-balance">
            <motion.span
              className="block"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {head}
            </motion.span>
            {tail ? (
              <motion.span
                className="mt-1 block text-brand italic"
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {tail}
              </motion.span>
            ) : null}
          </h1>
          <motion.p
            className="mt-4 max-w-xl text-base text-white/90 drop-shadow-sm md:text-lg"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.45 }}
          >
            {t("subtitle")}
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              size="lg"
              className="h-12 min-w-[140px] bg-brand px-6 text-brand-foreground hover:bg-brand/90"
              nativeButton={false}
              render={<Link href="/licenses" />}
            >
              {t("checkCourses")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 min-w-[140px] border-white/30 bg-white/5 px-6 text-white hover:bg-white/15"
              nativeButton={false}
              render={<Link href="/about" />}
            >
              {t("learnMore")}
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <a
        href="#stats"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-[0.2em] text-white/55 uppercase"
      >
        {t("scroll")}
        <ChevronDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
