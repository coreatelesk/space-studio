"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export const LUXURY_EASE = "power3.out";
export const LUXURY_DURATION = 0.9;

/**
 * Registers GSAP plugins once on the client and applies
 * baseline studio animation defaults.
 */
export function registerGsap(): typeof gsap {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      ease: LUXURY_EASE,
      duration: LUXURY_DURATION,
    });
    isRegistered = true;
  }

  return gsap;
}

/**
 * Checks whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Creates a scoped GSAP context bound to a React ref for safe mount/unmount cleanup.
 */
export function createGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void,
): gsap.Context {
  registerGsap();
  return gsap.context(setup, scopeRef);
}

export { gsap, ScrollTrigger };
