import type { Transition, Variants } from "framer-motion";

export const easePremium: Transition["ease"] = [0.22, 1, 0.36, 1];

export const duration = {
  fast: 0.2,
  base: 0.45,
  slow: 0.7,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easePremium },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.base, ease: easePremium },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.base, ease: easePremium },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.base, ease: easePremium },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: duration.base, ease: easePremium },
  },
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(12% 12% 12% 12%)", opacity: 0.6, scale: 1.04 },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: easePremium },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: duration.base, ease: easePremium },
  },
  exit: {
    opacity: 0,
    transition: { duration: duration.fast, ease: easePremium },
  },
};

export const curtain: Variants = {
  initial: { scaleY: 1 },
  animate: {
    scaleY: 0,
    transition: { duration: 0.65, ease: easePremium },
  },
  exit: {
    scaleY: 1,
    transition: { duration: 0.45, ease: easePremium },
  },
};

export const reducedMotionVariants = (variants: Variants): Variants => {
  const next: Variants = {};
  for (const key of Object.keys(variants)) {
    next[key] = { opacity: 1, x: 0, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0%)" };
  }
  return next;
};
