"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: "house" | "building" | "armchair";
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Residential Interiors",
    description:
      "Personalised homes shaped around your lifestyle, with thoughtful layouts, refined materials and timeless details.",
    icon: "house",
  },
  {
    number: "02",
    title: "Commercial Spaces",
    description:
      "Distinctive environments that bring your brand identity to life through purposeful design and seamless functionality.",
    icon: "building",
  },
  {
    number: "03",
    title: "Interior Styling",
    description:
      "The finishing touch through curated furniture, lighting, art and objects that give every space its character.",
    icon: "armchair",
  },
];

function ServiceIcon({ type }: { type: ServiceItem["icon"] }) {
  if (type === "house") {
    return (
      <svg
        className="h-6 w-6 text-[#173F35]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M3 10.5L12 3.5L21 10.5" />
        <path d="M5.5 9V20.5H18.5V9" />
        <path d="M10 20.5V14H14V20.5" />
      </svg>
    );
  }

  if (type === "building") {
    return (
      <svg
        className="h-6 w-6 text-[#173F35]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M4.5 20.5V4.5H14.5V20.5" />
        <path d="M14.5 9.5H19.5V20.5" />
        <path d="M3 20.5H21" />
        <path d="M8 8.5H11M8 12.5H11M8 16.5H11" />
      </svg>
    );
  }

  return (
    <svg
      className="h-6 w-6 text-[#173F35]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M6.5 11.5V6.5H17.5V11.5" />
      <path d="M4.5 11.5H7.5V16.5H16.5V11.5H19.5V16.5H4.5V11.5Z" />
      <path d="M6.5 16.5V20M17.5 16.5V20" />
    </svg>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(1);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = createGsapContext(sectionRef, () => {
      gsap.from("[data-services-intro]", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-services-media]", {
        clipPath: "inset(8% 0% 0% 0%)",
        scale: 1.03,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        clearProps: "clipPath,transform,opacity",
        scrollTrigger: {
          trigger: "[data-services-media]",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from("[data-service-desktop-card]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-service-desktop-grid]",
          start: "top 86%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        setActiveMobileIndex((prev) => Math.min(SERVICES.length - 1, prev + 1));
      } else {
        setActiveMobileIndex((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveMobileIndex((prev) => Math.min(SERVICES.length - 1, prev + 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveMobileIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <Section id="services" tone="chalk" className="py-20 sm:py-24 lg:py-32">
      <div ref={sectionRef}>
        <Container className="max-w-[1440px]">
          {/* Heading Area */}
          <div className="max-w-2xl text-left">
            <p
              data-services-intro
              className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#173F35] sm:text-[11px]"
            >
              OUR EXPERTISE
            </p>
            <h2
              data-services-intro
              className="mt-3 font-serif text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.015em] text-balance text-[#242A26]"
            >
              Thoughtfully designed. Beautifully lived.
            </h2>
            <p
              data-services-intro
              className="mt-3.5 text-[clamp(0.9375rem,1.4vw,1rem)] leading-relaxed text-[#525B55] sm:mt-5"
            >
              Every space begins with an idea. We bring that idea to life
              through thoughtful planning, considered design and carefully
              crafted details.
            </p>
          </div>

          {/* Architectural Image + Long Rounded Forest-Green Offset Rectangle */}
          <div className="relative mt-10 pb-8 sm:mt-14 sm:pb-8 lg:mt-16 lg:pb-10">
            {/* Tall/Long Offset Forest-Green Rounded Backdrop covering image & cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 bottom-0 left-[38%] rounded-xl bg-[#173F35] sm:left-[42%] lg:left-[44%]"
            />

            <div className="relative pt-4 pr-4 sm:pt-7 sm:pr-7 lg:pt-9 lg:pr-9">
              {/* Main Architectural Photograph (16:9 matches natural 1670x942 ratio so complete image is visible) */}
              <div
                data-services-media
                className="relative z-10 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#242A26] lg:aspect-[16/8.2]"
              >
                <Image
                  src="/webpic/service.png"
                  alt="THE SPACE STUDIO architectural interior design composition"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1440px) 92vw, 1344px"
                  className="h-full w-full object-contain object-center"
                />
              </div>
            </div>

            {/* Desktop & Tablet Overlapping Horizontal Cards */}
            <div
              data-service-desktop-grid
              className="relative z-20 mx-3 -mt-14 hidden grid-cols-3 gap-5 md:grid lg:mx-8 lg:-mt-24 lg:gap-7 xl:mx-12"
            >
              {SERVICES.map((service) => (
                <article
                  key={service.number}
                  data-service-desktop-card
                  className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-[0_14px_38px_rgba(36,42,38,0.07)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(23,63,53,0.12)] lg:p-8 xl:p-9"
                >
                  <div>
                    <ServiceIcon type={service.icon} />

                    <h3 className="mt-6 font-serif text-xl leading-snug font-normal text-[#242A26] lg:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed text-[#525B55] lg:text-sm">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>

        {/* Mobile Center-Focused Swipeable Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Our Services"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative -mt-6 overflow-hidden pt-2 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F35] md:hidden"
        >
          <div className="relative z-20 mx-auto min-h-[280px] w-full max-w-[430px]">
            {SERVICES.map((service, idx) => {
              const offset = idx - activeMobileIndex;
              const isActive = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;

              const translatePercent = offset * 84;
              const scale = isActive ? 1 : isAdjacent ? 0.9 : 0.84;

              return (
                <article
                  key={service.number}
                  onClick={() => !isActive && setActiveMobileIndex(idx)}
                  aria-hidden={!isActive}
                  style={{
                    transform: `translate3d(calc(-50% + ${translatePercent}%), 0, 0) scale(${scale})`,
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className={cn(
                    "absolute top-0 left-1/2 flex min-h-[256px] w-[78%] flex-col justify-between rounded-xl bg-white p-6 transition-[transform,opacity,box-shadow] duration-500 motion-reduce:transition-none",
                    isActive
                      ? "z-20 opacity-100 shadow-[0_18px_40px_rgba(23,63,53,0.14)]"
                      : isAdjacent
                        ? "z-10 cursor-pointer opacity-60 shadow-[0_10px_24px_rgba(36,42,38,0.06)]"
                        : "pointer-events-none z-0 opacity-0",
                  )}
                >
                  <div>
                    <ServiceIcon type={service.icon} />

                    <h3 className="mt-5 font-serif text-[clamp(1.3125rem,2.4vw,1.5rem)] leading-snug font-normal text-[#242A26]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#525B55]">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimal 3-Step Pagination */}
          <div
            aria-label="Service card pagination"
            className="mt-4 flex items-center justify-center gap-2.5"
          >
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeMobileIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveMobileIndex(idx)}
                  aria-label={`Show ${service.title}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "h-1.5 transition-all duration-300 cursor-pointer",
                    isActive ? "w-7 bg-[#173F35]" : "w-2.5 bg-[#A5A5A0]/50",
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
