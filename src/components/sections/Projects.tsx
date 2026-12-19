"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CONCEPT_PROJECTS } from "@/data/projects";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

const DESKTOP_LAYOUT_CLASSES = [
  "md:col-span-7",
  "md:col-span-5 md:mt-20 lg:mt-28",
  "md:col-span-12",
];

const DESKTOP_ASPECT_CLASSES = [
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[16/9] lg:aspect-[21/10]",
];

// Trailing clone of first project so 3 -> 1 transitions smoothly forward
const MOBILE_SLIDES = [...CONCEPT_PROJECTS, CONCEPT_PROJECTS[0]];

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mobileViewportRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = createGsapContext(sectionRef, () => {
      gsap.from("[data-projects-intro-heading]", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-projects-intro-desc]", {
        y: 14,
        opacity: 0,
        duration: 0.5,
        delay: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.utils
        .toArray<HTMLElement>("[data-project-card]")
        .forEach((card) => {
          const media = card.querySelector("[data-project-media]");
          const details = card.querySelector("[data-project-details]");
          const title = card.querySelector("[data-project-title]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          });

          if (media) {
            tl.from(
              media,
              {
                clipPath: "inset(14% 0% 0% 0%)",
                scale: 1.03,
                duration: 0.9,
                ease: "power2.out",
                clearProps: "clipPath,transform",
              },
              0,
            );
          }

          if (details) {
            tl.from(
              details,
              {
                y: 10,
                opacity: 0,
                duration: 0.42,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              0.24,
            );
          }

          if (title) {
            tl.from(
              title,
              {
                y: 16,
                opacity: 0,
                duration: 0.52,
                ease: "power2.out",
                clearProps: "transform,opacity",
              },
              0.32,
            );
          }
        });
    });

    return () => ctx.revert();
  }, []);

  // Mobile GPU-composited one-by-one calm auto-switch + live finger-tracking swipe
  useEffect(() => {
    const viewport = mobileViewportRef.current;
    const track = mobileTrackRef.current;
    if (!viewport || !track) {
      return;
    }

    const reduced = prefersReducedMotion();
    let currentIndex = 0;
    let isAnimating = false;
    let isPaused = false;
    let isDragging = false;
    let gestureLocked: "none" | "horizontal" | "vertical" = "none";
    let didDrag = false;
    let resumeTimer: number | undefined;
    let touchStartX = 0;
    let touchStartY = 0;
    let startXPercent = 0;
    let lastDx = 0;

    gsap.set(track, { xPercent: 0, force3D: true });

    const goToSlide = (targetIndex: number, duration = 0.95) => {
      isAnimating = true;

      const finish = () => {
        if (targetIndex >= CONCEPT_PROJECTS.length) {
          gsap.set(track, { xPercent: 0 });
          currentIndex = 0;
        } else if (targetIndex < 0) {
          gsap.set(track, { xPercent: -100 * (CONCEPT_PROJECTS.length - 1) });
          currentIndex = CONCEPT_PROJECTS.length - 1;
        } else {
          currentIndex = targetIndex;
        }
        isAnimating = false;
      };

      if (reduced) {
        gsap.set(track, { xPercent: -100 * targetIndex });
        finish();
        return;
      }

      gsap.to(track, {
        xPercent: -100 * targetIndex,
        duration,
        ease: "power2.out",
        force3D: true,
        overwrite: "auto",
        onComplete: finish,
      });
    };

    const scheduleResume = () => {
      if (resumeTimer !== undefined) {
        window.clearTimeout(resumeTimer);
      }
      resumeTimer = window.setTimeout(() => {
        isPaused = false;
      }, 3000);
    };

    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;

      gsap.killTweensOf(track);
      isAnimating = false;
      isPaused = true;
      isDragging = true;
      gestureLocked = "none";
      didDrag = false;
      lastDx = 0;
      if (resumeTimer !== undefined) {
        window.clearTimeout(resumeTimer);
      }

      // Normalize if currently resting on trailing clone
      if (currentIndex >= CONCEPT_PROJECTS.length) {
        currentIndex = 0;
        gsap.set(track, { xPercent: 0 });
      }

      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      startXPercent = Number(gsap.getProperty(track, "xPercent")) || -100 * currentIndex;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!isDragging) return;
      const touch = event.touches[0];
      if (!touch) return;

      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;

      if (gestureLocked === "none") {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        gestureLocked = Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
      }

      if (gestureLocked !== "horizontal") return;

      didDrag = true;
      lastDx = dx;
      const width = viewport.clientWidth || 1;
      let dragPercent = startXPercent + (dx / width) * 100;

      // If swiping right from slide 0, seamlessly wrap to trailing clone zone
      if (dragPercent > 0) {
        dragPercent -= 100 * CONCEPT_PROJECTS.length;
      }

      gsap.set(track, { xPercent: dragPercent });
    };

    const handleTouchEnd = () => {
      if (!isDragging) return;
      isDragging = false;

      if (gestureLocked === "horizontal") {
        const width = viewport.clientWidth || 1;
        const threshold = Math.min(55, width * 0.16);

        if (lastDx < -threshold) {
          goToSlide(currentIndex + 1, 0.55);
        } else if (lastDx > threshold) {
          if (currentIndex === 0) {
            goToSlide(CONCEPT_PROJECTS.length - 1, 0.55);
          } else {
            goToSlide(currentIndex - 1, 0.55);
          }
        } else {
          goToSlide(currentIndex, 0.45);
        }
      }

      gestureLocked = "none";
      scheduleResume();
    };

    const handleClickCapture = (event: MouseEvent) => {
      if (didDrag) {
        event.preventDefault();
        event.stopPropagation();
        didDrag = false;
      }
    };

    const intervalId = reduced
      ? undefined
      : window.setInterval(() => {
          if (isPaused || isDragging || isAnimating || window.innerWidth >= 768) {
            return;
          }
          goToSlide(currentIndex + 1, 1.05);
        }, 4200);

    viewport.addEventListener("touchstart", handleTouchStart, { passive: true });
    viewport.addEventListener("touchmove", handleTouchMove, { passive: true });
    viewport.addEventListener("touchend", handleTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    viewport.addEventListener("click", handleClickCapture, true);

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      if (resumeTimer !== undefined) {
        window.clearTimeout(resumeTimer);
      }
      gsap.killTweensOf(track);
      viewport.removeEventListener("touchstart", handleTouchStart);
      viewport.removeEventListener("touchmove", handleTouchMove);
      viewport.removeEventListener("touchend", handleTouchEnd);
      viewport.removeEventListener("touchcancel", handleTouchEnd);
      viewport.removeEventListener("click", handleClickCapture, true);
    };
  }, []);

  return (
    <Section
      id="projects"
      tone="chalk"
      className="flex min-h-[85svh] flex-col justify-center py-20 sm:py-28 lg:py-36"
    >
      <div ref={sectionRef}>
        <Container className="max-w-[1440px]">
          {/* Section Tagline, Header & Intro */}
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
              OUR CREATIONS
            </p>
            <h2
              data-projects-intro-heading
              className="mt-2.5 font-serif text-[clamp(1.875rem,4.2vw,3rem)] leading-[1.12] font-normal tracking-[-0.015em] text-balance text-[#252724] sm:mt-3"
            >
              Curated Piece of Work
            </h2>
            <p
              data-projects-intro-desc
              className="mt-3 text-[clamp(0.9375rem,1.4vw,1rem)] leading-relaxed text-[#252724]/75 sm:mt-4"
            >
              Every space has its own character, shaped by thoughtful design.
            </p>
          </div>

          {/* Desktop & Tablet Asymmetric Editorial Gallery */}
          <div className="mt-16 hidden grid-cols-1 gap-x-10 gap-y-24 md:grid md:grid-cols-12 lg:mt-20 lg:gap-x-14 lg:gap-y-28">
            {CONCEPT_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                data-project-card
                className={cn(
                  "group",
                  DESKTOP_LAYOUT_CLASSES[index] ?? "md:col-span-6",
                )}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F32]"
                >
                  <div
                    data-project-media
                    className={cn(
                      "relative w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-[#F6F4EC]",
                      DESKTOP_ASPECT_CLASSES[index] ?? "aspect-[16/10]",
                    )}
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fill
                      priority={index === 0}
                      sizes={
                        index === 2
                          ? "(min-width: 1280px) 1280px, 95vw"
                          : "(min-width: 1024px) 55vw, 50vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />

                    {/* White shade overlay + Show Details on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/35 opacity-0 backdrop-blur-[1px] transition-opacity duration-500 ease-out group-hover:opacity-100"
                    >
                      <span className="border border-[#252724]/15 bg-white/95 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#252724] shadow-sm">
                        Show Details
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 border-b border-[#D9DFD3] pb-5">
                    <div
                      data-project-details
                      className="grid grid-cols-3 items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#252724]/75"
                    >
                      <span className="text-left">{project.city}</span>
                      <span className="text-center">{project.year}</span>
                      <span className="text-right">{project.area}</span>
                    </div>

                    <h3
                      data-project-title
                      className="mt-3 font-serif text-2xl font-normal text-[#252724] transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:text-[#173F32] lg:text-3xl"
                    >
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Mobile One-by-One Full-Size Calm Auto-Switching & Swipeable Gallery */}
          <div
            ref={mobileViewportRef}
            className="mt-9 overflow-hidden md:hidden"
          >
            <div ref={mobileTrackRef} className="flex will-change-transform">
              {MOBILE_SLIDES.map((project, idx) => {
                const isClone = idx >= CONCEPT_PROJECTS.length;
                return (
                  <article
                    key={`${project.slug}-${idx}`}
                    aria-hidden={isClone ? true : undefined}
                    className="w-full shrink-0 border-b border-[#D9DFD3] pb-6"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      tabIndex={isClone ? -1 : undefined}
                      className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F32]"
                    >
                      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-[#F6F4EC]">
                        <Image
                          src={project.heroImage}
                          alt={project.heroAlt}
                          fill
                          priority={idx === 0}
                          sizes="94vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-3 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#252724]/75">
                        <span className="text-left">{project.city}</span>
                        <span className="text-center">{project.year}</span>
                        <span className="text-right">{project.area}</span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-[clamp(1.375rem,2.4vw,1.625rem)] leading-snug font-normal text-[#252724]">
                        {project.title}
                      </h3>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </div>
    </Section>
  );
}
