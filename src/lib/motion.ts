import type { Transition, Variants } from "motion/react";

export const SPRINGS = {
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } satisfies Transition,
  gentle: { type: "spring", stiffness: 260, damping: 26, mass: 1 } satisfies Transition,
  sheet: { type: "spring", stiffness: 360, damping: 34 } satisfies Transition,
};

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const FADE_UP_ITEM: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRINGS.gentle,
  },
};
