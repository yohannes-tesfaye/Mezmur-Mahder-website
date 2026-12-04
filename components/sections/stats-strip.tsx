"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { stats } from "@/data/stats";
import { formatNumber } from "@/lib/formatters";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal } from "@/components/ui/reveal";

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduced = useReducedMotion();
  const locale = useLocale();
  const [n, setN] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    if (reduced) {
      queueMicrotask(() => setN(value));
      return;
    }
    const start = performance.now();
    const dur = 1100;
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduced]);

  return (
    <span
      ref={ref}
      className="block font-display text-4xl font-semibold tracking-tight tabular-nums md:text-5xl"
    >
      {formatNumber(n, locale)}
    </span>
  );
}

export function StatsStrip() {
  const t = useTranslations("stats");

  return (
    <section id="stats" className="border-y border-border/70 bg-card section-pad">
      <div className="container-site">
        <Reveal className="mb-6 max-w-2xl">
          <h2 className="font-display text-fluid-h3 font-semibold tracking-tight">
            {t("title")}
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06} className="text-center md:text-left">
              <Counter value={s.value} />
              <p className="mt-2 text-sm text-muted-foreground">{t(s.labelKey)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
