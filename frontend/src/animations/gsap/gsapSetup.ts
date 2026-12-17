import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Register GSAP plugins once at module load.
 *
 * Phase 5 will use this setup for a single pinned scroll-driven animation
 * on the landing page (five gold threads converging into one central record).
 * No ScrollTrigger instances are created in Phase 1.
 */
gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
