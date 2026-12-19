"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/cn";

interface ApproachStage {
  index: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const APPROACH_STAGES: ApproachStage[] = [
  {
    index: "01",
    title: "Architectural Structure",
    description: "Thoughtful proportions and natural light.",
    image: "/webpic/about1.png",
    alt: "Architectural Structure — thoughtful proportions and natural light",
  },
  {
    index: "02",
    title: "Material Selection",
    description: "Honest materials and timeless textures.",
    image: "/webpic/about2.png",
    alt: "Material Selection — honest materials and timeless textures",
  },
  {
    index: "03",
    title: "Lighting & Detailing",
    description: "Light, shadow and considered details.",
    image: "/webpic/about3.png",
    alt: "Lighting and Detailing — light, shadow and considered details",
  },
  {
    index: "04",
    title: "Finished Interior",
    description: "Spaces designed around everyday living.",
    image: "/webpic/about4.png",
    alt: "Finished Interior — spaces designed around everyday living",
  },
];

function renderStageTitle(title: string) {
  const parts = title.split(" & ");
  if (parts.length === 1) {
    return title;
  }
  return (
    <>
      {parts[0]}{" "}
      <span className="font-sans text-[0.88em] font-normal">&amp;</span>{" "}
      {parts.slice(1).join(" & ")}
    </>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  // Desktop refs
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const desktopLeftColRef = useRef<HTMLDivElement>(null);
  const desktopImageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopProgressRef = useRef<HTMLSpanElement>(null);
  const desktopTriggerRef = useRef<ScrollTrigger | null>(null);

  // Mobile refs
  const mobilePinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileTextWrapRef = useRef<HTMLDivElement>(null);

  const [activeDesktopIndex, setActiveDesktopIndex] = useState(0);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const prevDesktopIndexRef = useRef(0);
  const prevMobileIndexRef = useRef(0);

  // Animate desktop layered image crossfade + subtle scale (1.03 -> 1.00)
  useEffect(() => {
    const prevIdx = prevDesktopIndexRef.current;
    if (prevIdx === activeDesktopIndex) {
      return;
    }
    prevDesktopIndexRef.current = activeDesktopIndex;

    const prevEl = desktopImageRefs.current[prevIdx];
    const nextEl = desktopImageRefs.current[activeDesktopIndex];
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      if (prevEl) gsap.set(prevEl, { opacity: 0, scale: 1, zIndex: 1 });
      if (nextEl) gsap.set(nextEl, { opacity: 1, scale: 1, zIndex: 2 });
      return;
    }

    if (prevEl) {
      gsap.killTweensOf(prevEl);
      gsap.set(prevEl, { zIndex: 1 });
      gsap.to(prevEl, {
        opacity: 0,
        scale: 0.985,
        duration: 0.65,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    if (nextEl) {
      gsap.killTweensOf(nextEl);
      gsap.set(nextEl, { zIndex: 2 });
      gsap.fromTo(
        nextEl,
        { opacity: 0, scale: 1.03 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    }
  }, [activeDesktopIndex]);

  // Animate mobile horizontal slide + active stage text when activeMobileIndex changes
  useEffect(() => {
    const trackEl = mobileTrackRef.current;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (trackEl) {
      const targetXPercent = -100 * activeMobileIndex;
      if (reduced) {
        gsap.set(trackEl, { xPercent: targetXPercent });
      } else {
        gsap.to(trackEl, {
          xPercent: targetXPercent,
          duration: 0.65,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    }

    const prevIdx = prevMobileIndexRef.current;
    if (prevIdx === activeMobileIndex) {
      return;
    }
    prevMobileIndexRef.current = activeMobileIndex;

    const wrap = mobileTextWrapRef.current;
    if (!wrap || reduced) return;

    const numEl = wrap.querySelector("[data-mobile-num]");
    const titleEl = wrap.querySelector("[data-mobile-title]");
    const descEl = wrap.querySelector("[data-mobile-desc]");

    gsap.killTweensOf([numEl, titleEl, descEl]);

    if (numEl) {
      gsap.fromTo(
        numEl,
        { opacity: 0.25 },
        { opacity: 1, duration: 0.35, ease: "power2.out" },
      );
    }
    if (titleEl) {
      gsap.fromTo(
        titleEl,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: "power2.out" },
      );
    }
    if (descEl) {
      gsap.fromTo(
        descEl,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, delay: 0.08, ease: "power2.out" },
      );
    }
  }, [activeMobileIndex]);

  // Setup GSAP ScrollTrigger via matchMedia for Desktop vs Mobile
  useEffect(() => {
    if (!sectionRef.current) return;
    registerGsap();

    const mm = gsap.matchMedia();

    // Initialize desktop image layers cleanly
    desktopImageRefs.current.forEach((el, idx) => {
      if (!el) return;
      gsap.set(el, {
        opacity: idx === 0 ? 1 : 0,
        scale: 1,
        zIndex: idx === 0 ? 2 : 1,
      });
    });

    // DESKTOP (>= 1024px): Cleanly pin the full composition and step smoothly through all 4 stages
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pinEl = desktopPinRef.current;
        if (!pinEl) return;

        const st = ScrollTrigger.create({
          trigger: pinEl,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            if (desktopProgressRef.current) {
              desktopProgressRef.current.style.transform = `scaleX(${p})`;
            }
            // If left column exceeds available viewport height on shorter screens,
            // smoothly scroll it upward inside the pin so Stage 04 is always visible.
            const leftEl = desktopLeftColRef.current;
            if (leftEl) {
              const overflow = Math.max(
                0,
                leftEl.scrollHeight - (window.innerHeight - 132),
              );
              leftEl.style.transform =
                overflow > 0 ? `translate3d(0, ${-overflow * p}px, 0)` : "";
            }
            // Give stage 04 a comfortable final dwell (0.72 -> 1.00) before unpinning
            const stageIdx =
              p < 0.24 ? 0 : p < 0.48 ? 1 : p < 0.72 ? 2 : 3;
            setActiveDesktopIndex((curr) =>
              curr === stageIdx ? curr : stageIdx,
            );
          },
        });

        desktopTriggerRef.current = st;

        return () => {
          desktopTriggerRef.current = null;
          st.kill();
        };
      },
    );

    // MOBILE & TABLET (< 1024px): Full-viewport pinned horizontal image storytelling
    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pinEl = mobilePinRef.current;
        const trackEl = mobileTrackRef.current;
        if (!pinEl || !trackEl) return;

        const st = ScrollTrigger.create({
          trigger: pinEl,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            if (trackEl) {
              gsap.set(trackEl, { xPercent: -100 * prevMobileIndexRef.current });
            }
          },
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            const nextStage =
              p < 0.24 ? 0 : p < 0.48 ? 1 : p < 0.72 ? 2 : 3;
            setActiveMobileIndex((curr) =>
              curr === nextStage ? curr : nextStage,
            );
          },
        });

        return () => {
          st.kill();
        };
      },
    );

    // REDUCED MOTION: Keep progress full and allow clean static/click exploration
    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (desktopProgressRef.current) {
        desktopProgressRef.current.style.transform = "scaleX(1)";
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleDesktopStageClick = (idx: number) => {
    setActiveDesktopIndex(idx);
    const st = desktopTriggerRef.current;
    if (st) {
      const targets = [0.1, 0.36, 0.6, 0.86];
      const targetScroll = st.start + (st.end - st.start) * targets[idx];
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const activeDesktopStage = APPROACH_STAGES[activeDesktopIndex];
  const activeMobileStage = APPROACH_STAGES[activeMobileIndex];

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative overflow-x-clip bg-white text-[#252724] selection:bg-[#173F35] selection:text-[#F3F1E8] [&_*::selection]:bg-[#173F35] [&_*::selection]:text-[#F3F1E8]"
    >
      {/* ===================== DESKTOP LAYOUT (>= 1024px) ===================== */}
      <div
        ref={desktopPinRef}
        className="mx-auto hidden h-screen max-w-[1440px] overflow-hidden px-8 pt-20 pb-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 xl:px-14 xl:gap-16"
      >
        {/* Left Column (~42% -> 5 of 12 cols) */}
        <div ref={desktopLeftColRef} className="lg:col-span-5 will-change-transform">
          <div className="max-w-lg pb-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#173F32]">
              OUR APPROACH
            </p>
            <h2 className="mt-2.5 font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[#252724] xl:text-[2.5rem]">
              Architecture that listens before it speaks.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#252724]/75">
              Every detail begins with a thoughtful design decision.
            </p>
          </div>

          <div className="space-y-1.5 border-t border-[#D9DFD3]/70 pt-3">
            {APPROACH_STAGES.map((stage, idx) => {
              const isActive = idx === activeDesktopIndex;
              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => handleDesktopStageClick(idx)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "group block w-full rounded-md px-4 py-3.5 text-left transition-all duration-500 ease-out cursor-pointer xl:px-5 xl:py-4",
                    isActive
                      ? "bg-[#173F35] opacity-100"
                      : "opacity-55 hover:bg-[#F3F1E8]/70 hover:opacity-85",
                  )}
                >
                  <div
                    className={cn(
                      "border-l-2 pl-4 transition-colors duration-500 ease-out",
                      isActive ? "border-[#B7C96B]" : "border-[#A5A5A0]/40",
                    )}
                  >
                    <span
                      className={cn(
                        "block text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-500",
                        isActive ? "text-[#B7C96B]" : "text-[#A5A5A0]",
                      )}
                    >
                      {stage.index}
                    </span>
                    <h3
                      className={cn(
                        "mt-1 font-serif text-xl leading-snug font-normal transition-colors duration-500 xl:text-2xl",
                        isActive ? "text-[#F3F1E8]" : "text-[#252724]/70",
                      )}
                    >
                      {renderStageTitle(stage.title)}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-xs leading-relaxed transition-all duration-500 ease-out xl:text-sm",
                        isActive
                          ? "translate-y-0 text-[#F3F1E8]/85 opacity-100"
                          : "translate-y-1 text-[#A5A5A0] opacity-80",
                      )}
                    >
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column (~58% -> 7 of 12 cols): Visual Presentation */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-[#F6F4EC]">
            {APPROACH_STAGES.map((stage, idx) => (
              <div
                key={stage.index}
                ref={(el) => {
                  desktopImageRefs.current[idx] = el;
                }}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  priority={idx === 0}
                  className="object-cover"
                />
              </div>
            ))}

            {/* Minimal active stage title at the bottom of the image */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-end bg-gradient-to-t from-[#252724]/75 via-[#252724]/25 to-transparent px-6 py-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F6F4EC]">
              <span>{renderStageTitle(activeDesktopStage.title)}</span>
            </div>
          </div>

          {/* Subtle progress indicator below the image */}
          <div className="mt-4 h-px w-full bg-[#D9DFD3]">
            <span
              ref={desktopProgressRef}
              className="block h-full w-full origin-left scale-x-0 bg-[#173F32]"
            />
          </div>
        </div>
      </div>

      {/* ===================== MOBILE & TABLET LAYOUT (< 1024px) ===================== */}
      <div className="lg:hidden">
        <div
          ref={mobilePinRef}
          className="mx-auto flex h-[100dvh] max-w-[1440px] flex-col justify-between px-5 pt-[4.5rem] pb-10 sm:px-8 sm:pt-20 sm:pb-12"
        >
          {/* Mobile Section Intro */}
          <div className="max-w-xl shrink-0 text-left">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
              OUR APPROACH
            </p>
            <h2 className="mt-1 font-serif text-[1.4rem] leading-[1.15] font-normal tracking-[-0.015em] text-[#252724] sm:mt-2 sm:text-3xl md:text-4xl">
              Architecture that listens before it speaks.
            </h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#252724]/75 sm:mt-2 sm:text-base">
              Every detail begins with a thoughtful design decision.
            </p>
          </div>

          {/* Horizontal Image Track: Expands into remaining vertical space */}
          <div className="my-3.5 flex-1 min-h-0 overflow-hidden sm:my-5">
            <div
              ref={mobileTrackRef}
              className="flex h-full will-change-transform"
            >
              {APPROACH_STAGES.map((stage, idx) => {
                const isActive = idx === activeMobileIndex;
                return (
                  <div
                    key={stage.index}
                    className={cn(
                      "relative h-full w-full shrink-0 overflow-hidden rounded-lg border border-[#D9DFD3]/80 bg-[#F6F4EC] transition-opacity duration-500 ease-out",
                      isActive ? "opacity-100" : "opacity-45",
                    )}
                  >
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(max-width: 1023px) 92vw, 50vw"
                      priority={idx === 0}
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="shrink-0">
            {/* Active Stage Number, Title & Description (only active stage shown) */}
            <div
              ref={mobileTextWrapRef}
              className="min-h-[78px] border-l-2 border-[#173F32] pl-3.5 sm:min-h-[96px] sm:pl-5"
            >
              <span
                data-mobile-num
                className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#173F32] sm:text-[11px]"
              >
                {activeMobileStage.index}
              </span>
              <h3
                data-mobile-title
                className="mt-1 font-serif text-xl leading-snug font-normal text-[#252724] sm:mt-1.5 sm:text-2xl"
              >
                {renderStageTitle(activeMobileStage.title)}
              </h3>
              <p
                data-mobile-desc
                className="mt-1 text-[13px] leading-relaxed text-[#252724]/75 sm:mt-1.5 sm:text-sm"
              >
                {activeMobileStage.description}
              </p>
            </div>

            {/* Minimal Mobile Progress Line */}
            <div className="mt-3.5 h-px w-full bg-[#D9DFD3] sm:mt-5">
              <span
                className="block h-full w-full origin-left bg-[#173F32] transition-transform duration-500 ease-out"
                style={{
                  transform: `scaleX(${(activeMobileIndex + 1) / APPROACH_STAGES.length})`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
