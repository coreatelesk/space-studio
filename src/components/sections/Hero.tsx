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
      className="relative z-0 h-screen min-h-[620px] w-full"
    >
      <div className="fixed inset-x-0 top-0 flex h-screen min-h-[620px] w-full items-end overflow-hidden bg-charcoal">
        {/* Full-screen luxury living-room photograph */}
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
          className="object-cover object-[60%_45%] sm:object-center"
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
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-charcoal/50 to-transparent"
      />

      {/* Asymmetrical deep forest-green organic wave emerging from bottom-left */}
      <div
        data-hero-shape
        className="relative z-10 w-[92%] max-w-[360px] sm:w-[70%] sm:max-w-[560px] lg:w-[54%] lg:max-w-[740px] xl:max-w-[800px]"
      >
        {/* Mobile organic wave */}
        <svg
          viewBox="0 0 540 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none block sm:hidden absolute bottom-0 left-0 h-full w-full"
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
          className="pointer-events-none hidden sm:block absolute bottom-0 left-0 h-full w-full"
        >
          <path
            d="M 0 480 L 0 18 C 145 -5, 315 10, 480 62 C 625 105, 755 145, 835 275 C 875 345, 895 420, 900 480 Z"
            fill="#173F35"
          />
        </svg>

        {/* Editorial content comfortably inside the organic shape */}
        <div className="relative z-10 px-5 pt-11 pb-6 pr-10 sm:px-10 sm:pt-16 sm:pb-10 sm:pr-20 lg:px-14 lg:pt-20 lg:pb-14 lg:pr-28">
          <h1
            data-hero-reveal
            className="font-serif text-[1.6rem] leading-[1.1] font-normal tracking-[-0.02em] text-chalk sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
          >
            Spaces that feel like you.
          </h1>
          <p
            data-hero-reveal
            className="mt-2.5 max-w-[260px] text-[13px] leading-relaxed text-chalk/85 sm:mt-4 sm:max-w-md sm:text-base lg:text-lg"
          >
            Considered from the first line to the final detail.
          </p>
          <div data-hero-reveal className="mt-5 sm:mt-7">
            <Button
              href="#projects"
              variant="inverted"
              className="bg-chalk text-botanical border-chalk px-3.5 py-1.5 text-[9.5px] tracking-[0.16em] hover:bg-moss hover:border-moss hover:text-charcoal sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              Explore Projects
            </Button>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
