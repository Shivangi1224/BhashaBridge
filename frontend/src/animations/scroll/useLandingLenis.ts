import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../gsap/gsapSetup";

/**
 * Landing-page-only smooth scrolling hook.
 *
 * IMPORTANT:
 * - Do NOT apply Lenis globally across search, detail, or form routes.
 * - Respects `prefers-reduced-motion: reduce`.
 * - Shares a single animation loop with GSAP ticker to prevent duplicate RAF loops
 *   and keep ScrollTrigger synchronized.
 */
export function useLandingLenis(enabled = true): void {
  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, [enabled]);
}
