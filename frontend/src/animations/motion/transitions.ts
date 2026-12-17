import type { Transition } from "motion/react";

/**
 * Shared Motion transition conventions for BhashaBridge.
 *
 * Reserve Motion for state-driven interactions (animated tabs, disclosure
 * panels, conflict/overlap info cards, baton-dot step indicators).
 * Use CSS transitions for simple hover/focus effects.
 */
export const UI_TRANSITION_FAST: Transition = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1],
};

export const UI_TRANSITION_STANDARD: Transition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1],
};

export const UI_SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};
