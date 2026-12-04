"use client";

import { usePathname } from "@/i18n/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Page transforms are CSS-only so the server-rendered markup is never stuck at
 * opacity 0 waiting for hydration (that delay used to push LCP past 4s).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <div key={pathname} className={reduced ? undefined : "page-enter"}>
      {children}
    </div>
  );
}
