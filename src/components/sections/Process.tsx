"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";
import type { ProcessStepItem } from "@/types/sections";

interface ProcessStepWithIcon extends ProcessStepItem {
  icon: "discover" | "concept" | "design" | "deliver";
}

const PROCESS_STEPS: ProcessStepWithIcon[] = [
  {
    number: "01",
    title: "Discover",
    tagline: "UNDERSTANDING YOUR VISION",
    description:
      "We begin by understanding your lifestyle, aspirations and requirements, exploring the space and identifying its possibilities.",
    icon: "discover",
  },
  {
    number: "02",
    title: "Concept",
    tagline: "SHAPING THE DIRECTION",
    description:
      "We develop the design vision through spatial planning, material palettes, textures and mood, creating a cohesive design direction.",
    icon: "concept",
  },
  {
    number: "03",
    title: "Design",
    tagline: "REFINING EVERY DETAIL",
    description:
      "We translate the concept into detailed drawings and specifications, refining materials, finishes, lighting and every essential element.",
    icon: "design",
  },
  {
    number: "04",
    title: "Deliver",
    tagline: "BRINGING IT TO LIFE",
    description:
      "We coordinate execution, oversee the finishing touches and bring every element together for a carefully completed space.",
    icon: "deliver",
  },
];

const TRANSITION_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const STAGE_DURATION_MS = 5000;

function ProcessIcon({ type }: { type: ProcessStepWithIcon["icon"] }) {
  if (type === "discover") {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" />
      </svg>
    );
  }

  if (type === "concept") {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3.5L3.5 8.5L12 13.5L20.5 8.5L12 3.5Z" />
        <path d="M3.5 13L12 18L20.5 13" />
      </svg>
    );
  }

  if (type === "design") {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15.5 4.5L19.5 8.5L8.5 19.5H4.5V15.5L15.5 4.5Z" />
        <path d="M13 7L17 11" />
      </svg>
    );
  }

  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 10.5L12 4L20 10.5V19.5H4V10.5Z" />
      <path d="M9.5 14L11.3 15.8L15 12" />
    </svg>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactionNonce, setInteractionNonce] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Track reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause autoplay when section is outside the viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Single managed 5-second autoplay interval (resets timer on manual selection)
  useEffect(() => {
    if (!isInView || reducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, STAGE_DURATION_MS);

    return () => window.clearInterval(intervalId);
  }, [isInView, reducedMotion, interactionNonce]);

  // Subtle initial entrance animation
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = createGsapContext(sectionRef, () => {
      gsap.from("[data-process-card]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    setInteractionNonce((n) => n + 1);
  };

  return (
    <Section id="process" tone="botanical" className="overflow-x-clip">
      <div ref={sectionRef}>
        <Container className="max-w-[1440px]">
          {/* Section Header */}
          <div className="max-w-2xl text-left">
            <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.26em] text-moss sm:text-[11px]">
              OUR PROCESS
            </p>
            <h2 className="font-serif text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.015em] text-balance text-white">
              Thoughtful Process,
              <br />
              Seamless Journey
            </h2>
            <p className="mt-4 text-[clamp(0.9375rem,1.4vw,1rem)] leading-relaxed text-sage sm:mt-5">
              Every project moves through four considered stages, ensuring
              clarity, creativity and care from the first conversation to the
              final handover.
            </p>
          </div>
        </Container>

        {/* ===================== DESKTOP 4-COLUMN HORIZONTAL PROCESS ===================== */}
        <div className="mt-14 hidden lg:block">
          {/* Full-bleed edge-to-edge line with interactive icon nodes aligned to 4 columns */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20"
            />
            <Container className="relative max-w-[1440px]">
              <div className="grid grid-cols-4 gap-8 xl:gap-10">
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;
                  return (
                    <div key={step.number} className="relative flex items-center">
                      <button
                        type="button"
                        onClick={() => handleSelectStage(idx)}
                        aria-label={`${step.title}: ${step.tagline}`}
                        aria-current={isActive ? "step" : undefined}
                        style={{ transitionTimingFunction: TRANSITION_EASING }}
                        className={cn(
                          "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 cursor-pointer",
                          isActive
                            ? "scale-110 border-moss bg-moss text-charcoal"
                            : isPassed
                              ? "border-moss/70 bg-forest text-white hover:border-moss"
                              : "border-white/30 bg-botanical text-sage/85 hover:border-white/60",
                        )}
                      >
                        <ProcessIcon type={step.icon} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </Container>
          </div>

          <Container className="mt-8 max-w-[1440px]">
            <div className="grid grid-cols-4 gap-8 xl:gap-10">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    data-process-card
                    onClick={() => handleSelectStage(idx)}
                    style={{
                      transform: isActive ? "scale(1.04)" : "scale(1)",
                      transitionTimingFunction: TRANSITION_EASING,
                    }}
                    className={cn(
                      "flex origin-top-left cursor-pointer flex-col justify-between transition-[transform,opacity] duration-500 motion-reduce:transition-none",
                      isActive ? "opacity-100" : "opacity-60 hover:opacity-85",
                    )}
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-white xl:text-3xl">
                        {step.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-500",
                          isActive ? "text-moss" : "text-sage/80",
                        )}
                      >
                        {step.tagline}
                      </p>
                    </div>

                    <p
                      className={cn(
                        "mt-5 text-sm leading-relaxed transition-colors duration-500",
                        isActive ? "text-white" : "text-chalk/80",
                      )}
                    >
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Container>
        </div>

        {/* ===================== MOBILE INTERACTIVE ICON STEPPER + SINGLE ACTIVE STAGE ===================== */}
        <div className="mt-10 lg:hidden">
          {/* Full-bleed edge-to-edge line with interactive icon nodes */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20"
            />
            <Container className="relative max-w-[1440px]">
              <div
                role="tablist"
                aria-label="Our Process Stages"
                className="flex items-center justify-between"
              >
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx < activeIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${step.title}: ${step.tagline}`}
                      onClick={() => handleSelectStage(idx)}
                      style={{ transitionTimingFunction: TRANSITION_EASING }}
                      className={cn(
                        "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 cursor-pointer",
                        isActive
                          ? "scale-110 border-moss bg-moss text-charcoal"
                          : isPassed
                            ? "border-moss/70 bg-forest text-white"
                            : "border-white/30 bg-botanical text-sage/85",
                      )}
                    >
                      <ProcessIcon type={step.icon} />
                    </button>
                  );
                })}
              </div>
            </Container>
          </div>

          <Container className="mt-8 max-w-[1440px]">
            <div className="relative min-h-[180px] sm:min-h-[160px]">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    role="tabpanel"
                    aria-hidden={!isActive}
                    style={{
                      transform: isActive ? "translateY(0)" : "translateY(8px)",
                      transitionTimingFunction: TRANSITION_EASING,
                    }}
                    className={cn(
                      "border-l-2 border-moss pl-4 text-left transition-[transform,opacity] duration-500 motion-reduce:transition-none",
                      isActive
                        ? "relative z-10 opacity-100"
                        : "pointer-events-none absolute inset-0 z-0 opacity-0",
                    )}
                  >
                    <h3 className="font-serif text-[clamp(1.5rem,3.6vw,1.875rem)] font-normal text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-moss">
                      {step.tagline}
                    </p>
                    <p className="mt-3.5 text-[15px] leading-relaxed text-chalk/90">
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
}
