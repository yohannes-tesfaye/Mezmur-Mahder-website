"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, reducedMotionVariants } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  once = true,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article";
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const v = reduced ? reducedMotionVariants(variants) : variants;

  return (
    <Tag
      className={cn(className)}
      variants={v}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-8% 0px -6% 0px", amount: 0.2 }}
      transition={reduced ? { duration: 0 } : { delay }}
    >
      {children}
    </Tag>
  );
}

export function RevealGroup({
  children,
  className,
  stagger = true,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8% 0px -6% 0px", amount: 0.15 }}
      variants={
        reduced
          ? { hidden: {}, visible: {} }
          : {
              hidden: {},
              visible: {
                transition: stagger
                  ? { staggerChildren: 0.08, delayChildren: 0.04 }
                  : undefined,
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}
