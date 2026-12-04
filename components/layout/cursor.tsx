"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HOVER_TARGETS =
  "a, button, [role='button'], input, textarea, select, label, .cursor-hover";

export function Cursor() {
  const finePointer = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();

  // No React state on pointer move: all updates go straight to motion values.
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const ringScale = useMotionValue(1);
  const dotScale = useMotionValue(1);

  const ringX = useSpring(x, { stiffness: 820, damping: 46, mass: 0.15 });
  const ringY = useSpring(y, { stiffness: 820, damping: 46, mass: 0.15 });

  useEffect(() => {
    if (!finePointer || reduced) return;

    document.body.classList.add("custom-cursor-active");
    document.body.style.cursor = "none";

    let hovered = false;
    let visible = false;

    const show = () => {
      if (visible) return;
      visible = true;
      animate(opacity, 1, { duration: 0.12 });
    };

    const move = (e: PointerEvent) => {
      // Direct motion-value writes keep this off the React render path.
      x.set(e.clientX);
      y.set(e.clientY);
      show();
    };

    const setHover = (next: boolean) => {
      if (hovered === next) return;
      hovered = next;
      animate(ringScale, next ? 2.9 : 1, { duration: 0.15, ease: "easeOut" });
      animate(dotScale, next ? 0.35 : 1, { duration: 0.15, ease: "easeOut" });
    };

    const over = (e: Event) => {
      const target = e.target as HTMLElement | null;
      setHover(Boolean(target?.closest(HOVER_TARGETS)));
    };

    const leave = () => {
      visible = false;
      opacity.set(0);
      setHover(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("mouseleave", leave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [dotScale, finePointer, opacity, reduced, ringScale, x, y]);

  if (!finePointer || reduced) return null;

  return (
    <>
      {/* Dot: follows the pointer with zero spring. */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference will-change-transform"
        style={{ x, y, opacity }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          style={{ scale: dotScale, width: 8, height: 8 }}
        />
      </motion.div>

      {/* Ring: very stiff spring, so the lag is barely visible. */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference will-change-transform"
        style={{ x: ringX, y: ringY, opacity }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80"
          style={{ scale: ringScale, width: 28, height: 28 }}
        />
      </motion.div>
    </>
  );
}
