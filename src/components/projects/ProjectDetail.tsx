"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import type { ConceptProject } from "@/data/projects";
import { cn } from "@/lib/cn";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

interface ProjectDetailProps {
  project: ConceptProject;
  otherProjects: ConceptProject[];
}

export function ProjectDetail({ project, otherProjects }: ProjectDetailProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!rootRef.current || prefersReducedMotion()) {
      return;
    }

    const ctx = createGsapContext(rootRef, () => {
      // Initial Hero entrance
      const heroTl = gsap.timeline();
      heroTl
        .from(
          "[data-detail-hero-meta]",
          {
            y: 12,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0,
        )
        .from(
          "[data-detail-hero-title]",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.1,
        )
        .from(
          "[data-detail-hero-media]",
          {
            clipPath: "inset(10% 0% 0% 0%)",
            scale: 1.05,
            opacity: 0,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "clipPath,transform,opacity",
          },
          0.18,
        );

      // Scroll-triggered section reveals
      gsap.utils.toArray<HTMLElement>("[data-detail-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Material swatches stagger
      gsap.from("[data-detail-material]", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-detail-materials-grid]",
          start: "top 84%",
          once: true,
        },
      });

      // Gallery image clipping reveals
      gsap.utils
        .toArray<HTMLElement>("[data-detail-gallery-item]")
        .forEach((item) => {
          const media = item.querySelector("[data-detail-gallery-media]");
          if (!media) return;
          gsap.from(media, {
            clipPath: "inset(12% 0% 0% 0%)",
            scale: 1.03,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          });
        });
    });

    return () => ctx.revert();
  }, [project.slug]);

  // Accessible Lightbox keyboard support
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((curr) =>
          curr === null ? 0 : (curr + 1) % project.gallery.length,
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((curr) =>
          curr === null
            ? 0
            : (curr - 1 + project.gallery.length) % project.gallery.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, project.gallery.length]);

  const specs = [
    { label: "Location", value: `${project.city}, India` },
    { label: "Year", value: project.year },
    { label: "Project Type", value: project.projectType },
    { label: "Typology", value: project.typology },
    { label: "Area", value: project.area },
    { label: "Project Status", value: project.status },
    { label: "Project Duration", value: project.duration },
    { label: "Scope", value: project.spaces.join(" · ") },
  ];

  const activeLightboxItem =
    lightboxIndex !== null ? project.gallery[lightboxIndex] : null;

  return (
    <div ref={rootRef} className="bg-[#F6F4EC] text-[#252724]">
      <Container className="max-w-[1440px] pt-28 pb-20 sm:pt-36 sm:pb-28">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          data-detail-hero-meta
          className="mb-5 flex flex-wrap items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#A5A5A0] sm:mb-8 sm:gap-2 sm:text-[11px] sm:tracking-[0.2em]"
        >
          <Link
            href="/"
            className="text-[#173F32] transition-colors hover:text-[#252724]"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/#projects"
            className="text-[#173F32] transition-colors hover:text-[#252724]"
          >
            Selected Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#252724]">
            {project.title}
          </span>
        </nav>

        {/* ===================== SECTION 01 — PROJECT HERO ===================== */}
        <header>
          {/* Project Title above Hero Visual (Mobile & Desktop) */}
          <div className="border-b border-[#D9DFD3] pb-5 md:pb-8">
            <h1
              data-detail-hero-title
              className="font-serif text-[1.65rem] leading-[1.1] font-normal tracking-[-0.02em] text-[#252724] sm:text-4xl lg:text-6xl"
            >
              {project.title}
            </h1>
          </div>

          {/* Larger Full-Width Hero Visual */}
          <div className="mt-6 md:mt-10">
            <div
              data-detail-hero-media
              className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-white md:aspect-[16/9]"
            >
              <Image
                src={project.heroImage}
                alt={project.heroAlt}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1344px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* ===================== SECTION 02 — PROJECT OVERVIEW ===================== */}
        <section
          data-detail-reveal
          className="mt-16 grid grid-cols-1 gap-6 border-b border-[#D9DFD3] pb-16 sm:gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-14 lg:pb-24"
        >
          <div className="lg:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
              Project Story
            </p>
            <h2 className="mt-2 font-serif text-[1.45rem] leading-[1.16] font-normal text-[#252724] sm:mt-3 sm:text-3xl lg:text-4xl">
              The Story Behind The Space.
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-5 lg:col-span-7">
            <p className="font-serif text-base leading-relaxed text-[#252724] sm:text-xl lg:text-2xl">
              {project.summary}
            </p>
            <p className="text-[13px] leading-relaxed text-[#252724]/75 sm:text-sm lg:text-base">
              {project.narrative[0]}
            </p>
          </div>
        </section>

        {/* ===================== SECTION 03 — PROJECT INFORMATION ===================== */}
        <section
          data-detail-reveal
          className="mt-16 rounded-lg bg-[#173F35] px-5 py-9 text-[#F3F1E8] sm:px-10 sm:py-12 lg:mt-24 lg:px-14 lg:py-14"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#B7C96B] sm:text-[11px]">
                Specifications
              </p>
              <h2 className="mt-1.5 font-serif text-[1.4rem] leading-[1.16] font-normal text-white sm:mt-2 sm:text-3xl">
                Project Overview.
              </h2>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 border-t border-white/15 pt-6 sm:gap-x-6 sm:gap-y-6 sm:pt-8 md:grid-cols-4 md:gap-x-10">
            {specs.map((item) => (
              <div
                key={item.label}
                className={cn(
                  item.label === "Scope" && "col-span-2 md:col-span-4 lg:col-span-2",
                )}
              >
                <dt className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#D9DFD3]/70 sm:text-[10px]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[13px] leading-relaxed text-[#F3F1E8] sm:mt-1.5 sm:text-sm">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ===================== SECTION 04 — DESIGN NARRATIVE ===================== */}
        <section
          data-detail-reveal
          className="mt-16 border-b border-[#D9DFD3] pb-16 lg:mt-24 lg:pb-24"
        >
          <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="max-w-xl">
                <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
                  Design Narrative
                </p>
                <h2 className="mt-1.5 font-serif text-[1.45rem] leading-[1.16] font-normal text-[#252724] sm:mt-2 sm:text-3xl lg:text-4xl">
                  Designing With Intention.
                </h2>
              </div>

              <div className="mt-6 space-y-4 text-[13px] leading-relaxed text-[#252724]/80 sm:mt-10 sm:space-y-5 sm:text-sm lg:mt-14 lg:text-base">
                {project.narrative.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {project.gallery[1] ? (
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-white">
                  <Image
                    src={project.gallery[1].imageSrc}
                    alt={project.gallery[1].caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* ===================== SECTION 05 — MATERIAL PALETTE ===================== */}
        <section
          data-detail-reveal
          className="mt-16 border-b border-[#D9DFD3] pb-16 lg:mt-24 lg:pb-24"
        >
          <div className="mb-6 sm:mb-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
              Materiality
            </p>
            <h2 className="mt-1.5 font-serif text-[1.45rem] leading-[1.16] font-normal text-[#252724] sm:mt-2 sm:text-3xl">
              Materials &amp; Finishes.
            </h2>
          </div>

          <div
            data-detail-materials-grid
            className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4"
          >
            {project.materials.map((material) => (
              <div
                key={material.name}
                data-detail-material
                className="group rounded-lg bg-[#173F35] p-3.5 text-[#F3F1E8] transition-colors duration-300 hover:bg-[#285849] sm:p-5"
              >
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: material.toneHex }}
                  className="h-10 w-full rounded border border-white/20 transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:h-14"
                />
                <p className="mt-3 font-serif text-sm text-white sm:mt-4 sm:text-base lg:text-lg">
                  {material.name}
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#D9DFD3]/85 sm:text-xs">
                  {material.application}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== SECTION 06 — PROJECT GALLERY ===================== */}
        <section className="mt-16 lg:mt-24">
          <div className="mb-6 flex items-end justify-between border-b border-[#D9DFD3] pb-4 sm:mb-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
                Editorial Photography
              </p>
              <h2 className="mt-1.5 font-serif text-[1.45rem] leading-[1.16] font-normal text-[#252724] sm:mt-2 sm:text-3xl">
                A Closer Look.
              </h2>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A5A5A0]">
              {project.gallery.length} Frames
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-12 md:gap-10">
            {project.gallery.map((item, idx) => {
              const isWide = idx % 3 === 0;
              return (
                <figure
                  key={item.id}
                  data-detail-gallery-item
                  className={cn(
                    "group",
                    isWide ? "md:col-span-12" : "md:col-span-6",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open full view: ${item.caption}`}
                    className="block w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F32]"
                  >
                    <div
                      data-detail-gallery-media
                      className={cn(
                        "relative w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-white",
                        isWide
                          ? "aspect-[4/3] md:aspect-[16/9]"
                          : "aspect-[4/3] md:aspect-[4/5]",
                      )}
                    >
                      <Image
                        src={item.imageSrc}
                        alt={item.caption}
                        fill
                        sizes={
                          isWide
                            ? "(max-width: 1280px) 100vw, 1280px"
                            : "(max-width: 768px) 100vw, 620px"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                </figure>
              );
            })}
          </div>
        </section>

        {/* ===================== SECTION 07 — RELATED PROJECTS ===================== */}
        <section
          data-detail-reveal
          className="mt-16 border-t border-[#D9DFD3] pt-14 lg:mt-24 lg:pt-16"
        >
          <div className="mb-6 sm:mb-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#173F32] sm:text-[11px]">
              More Studies
            </p>
            <h2 className="mt-1.5 font-serif text-[1.45rem] leading-[1.16] font-normal text-[#252724] sm:mt-2 sm:text-3xl">
              Related Projects.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173F32]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#D9DFD3] bg-[#F6F4EC]">
                  <Image
                    src={other.heroImage}
                    alt={other.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-3.5 border-b border-[#D9DFD3] pb-5 sm:mt-4">
                  <div className="grid grid-cols-3 items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#252724]/75 sm:text-xs sm:tracking-[0.16em]">
                    <span className="text-left">{other.city}</span>
                    <span className="text-center">{other.year}</span>
                    <span className="text-right">{other.area}</span>
                  </div>

                  <h2 className="mt-2 font-serif text-xl font-normal text-[#252724] transition-colors duration-300 group-hover:text-[#173F32] sm:mt-3 sm:text-2xl lg:text-3xl">
                    {other.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================== SECTION 08 — CONTACT CTA ===================== */}
        <section
          data-detail-reveal
          className="mt-16 rounded-lg border border-[#D9DFD3] bg-[#173F32] px-5 py-10 text-[#F6F4EC] sm:px-10 sm:py-16 lg:mt-20 lg:px-14"
        >
          <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-[1.5rem] leading-tight font-normal text-white sm:text-3xl lg:text-4xl">
                Have a Space in Mind?
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#D9DFD3] sm:mt-3 sm:text-base">
                Let&apos;s create something thoughtful together. Tell us about
                your project and begin a conversation with The Space Studio.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                href="/#contact"
                variant="inverted"
                className="bg-[#F6F4EC] text-[#173F32] border-[#F6F4EC] px-5 py-2.5 text-[11px] hover:bg-[#D9DFD3] hover:border-[#D9DFD3] sm:px-6 sm:py-3.5 sm:text-xs"
              >
                START A CONVERSATION
              </Button>
            </div>
          </div>
        </section>
      </Container>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#252724]/95 p-4 text-white backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#D9DFD3]">
              <span>
                {(lightboxIndex ?? 0) + 1} / {project.gallery.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="border border-white/25 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white hover:border-white cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#252724]">
              <Image
                src={activeLightboxItem.imageSrc}
                alt={activeLightboxItem.caption}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs leading-relaxed text-[#D9DFD3]">
                {activeLightboxItem.caption}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((curr) =>
                      curr === null
                        ? 0
                        : (curr - 1 + project.gallery.length) %
                          project.gallery.length,
                    )
                  }
                  className="border border-white/25 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white hover:border-white cursor-pointer"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((curr) =>
                      curr === null ? 0 : (curr + 1) % project.gallery.length,
                    )
                  }
                  className="border border-white/25 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white hover:border-white cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
