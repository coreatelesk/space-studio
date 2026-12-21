"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FrameSequenceCanvas,
  type FrameLoadProgress,
} from "@/components/canvas/FrameSequenceCanvas";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { HERO_FRAME_COUNT } from "@/lib/frames";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasDispatchedReadyRef = useRef(false);

  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const handleLoadProgress = useCallback((progress: FrameLoadProgress) => {
    if (progress.firstFrameReady && !hasDispatchedReadyRef.current) {
      hasDispatchedReadyRef.current = true;
      setFirstFrameReady(true);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("tss:hero-ready"));
      }
    }
  }, []);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) {
      return;
    }

    let hasPlayed = false;
    let tl: gsap.core.Timeline | null = null;

    const ctx = createGsapContext(sectionRef, () => {
      gsap.set("[data-hero-shape]", {
        y: 36,
        scale: 0.97,
        opacity: 0,
        transformOrigin: "bottom left",
      });
      gsap.set("[data-hero-reveal]", {
        y: 18,
        opacity: 0,
      });
    });

    const playEntrance = () => {
      if (hasPlayed || !sectionRef.current) return;
      hasPlayed = true;
      ctx.add(() => {
        tl = gsap.timeline();
        tl.to(
          "[data-hero-shape]",
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.08,
        ).to(
          "[data-hero-reveal]",
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.38,
        );
      });
    };

    const introAlreadyDone = Boolean(
      (window as Window & { __tssIntroDone?: boolean }).__tssIntroDone,
    );

    let fallbackTimer: number | undefined;
    if (introAlreadyDone) {
      playEntrance();
    } else {
      window.addEventListener("tss:intro-done", playEntrance, { once: true });
      fallbackTimer = window.setTimeout(playEntrance, 6500);
    }

    return () => {
      window.removeEventListener("tss:intro-done", playEntrance);
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      tl?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-viewport relative z-0 flex w-full items-end justify-start overflow-hidden bg-charcoal"
    >
      {/* Full-screen luxury living-room photograph constrained to hero */}
      <div className="absolute inset-0">
        <Image
          src="/assets/herobg.png"
          alt="THE SPACE STUDIO signature interior space"
          fill
          priority
          quality={95}
          sizes="100vw"
          onLoad={() =>
            handleLoadProgress({
              loaded: 1,
              total: 1,
              percent: 100,
              firstFrameReady: true,
              isComplete: true,
            })
          }
          className="object-cover object-[62%_42%] sm:object-center"
        />

        {/* <FrameSequenceCanvas
          triggerRef={sectionRef}
          frameCount={HERO_FRAME_COUNT}
          onLoadProgress={handleLoadProgress}
          ariaLabel="The Space Studio cinematic architectural interior frame sequence"
          className={cn(
            "transition-opacity duration-700",
            firstFrameReady ? "opacity-100" : "opacity-0",
          )}
        /> */}
      </div>

      {/* Subtle top-edge gradient solely for transparent navbar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-charcoal/50 to-transparent sm:h-36"
      />

      {/* Asymmetrical deep forest-green organic wave emerging from bottom-left */}
      <div
        data-hero-shape
        className="relative z-10 w-[92%] max-w-[400px] sm:w-[70%] sm:max-w-[560px] lg:w-[56%] lg:max-w-[780px] xl:max-w-[820px]"
      >
        {/* Mobile organic wave */}
        <svg
          viewBox="0 0 540 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 block h-full w-full sm:hidden"
        >
          <path
            d="M 0 420 L 0 32 C 110 2, 240 22, 365 72 C 445 104, 505 220, 540 420 Z"
            fill="#173F35"
          />
        </svg>

        {/* Desktop & tablet organic wave */}
        <svg
          viewBox="0 0 900 480"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-full w-full sm:block"
        >
          <path
            d="M 0 480 L 0 18 C 145 -5, 315 10, 480 62 C 625 105, 755 145, 835 275 C 875 345, 895 420, 900 480 Z"
            fill="#173F35"
          />
        </svg>

        {/* Editorial content comfortably inside the organic shape */}
        <div className="relative z-10 px-[var(--gutter-x)] pt-[clamp(2.5rem,5.5vh,3.75rem)] pr-10 pb-[calc(clamp(1.75rem,4vh,2.75rem)+env(safe-area-inset-bottom))] sm:px-10 sm:pt-16 sm:pr-20 sm:pb-10 lg:px-14 lg:pt-20 lg:pr-28 lg:pb-14">
          <h1
            data-hero-reveal
            className="font-serif text-[clamp(2rem,4.8vw+0.35rem,4.75rem)] leading-[1.04] font-normal tracking-[-0.02em] text-balance text-chalk"
          >
            Spaces that feel like you.
          </h1>
          <p
            data-hero-reveal
            className="text-body mt-2.5 max-w-[30ch] text-chalk/85 sm:mt-4 sm:max-w-[44ch]"
          >
            Considered from the first line to the final detail.
          </p>
          <div data-hero-reveal className="mt-4 sm:mt-7">
            <Button
              href="#projects"
              variant="inverted"
              className="bg-chalk text-botanical border-chalk px-5 py-2.5 tracking-[0.18em] hover:bg-moss hover:border-moss hover:text-charcoal sm:px-6 sm:py-3.5 sm:tracking-[0.2em]"
            >
              Explore Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
