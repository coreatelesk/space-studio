"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";
import type { NavItem } from "@/types/sections";

const NAV_ITEMS: NavItem[] = [
  { label: "Projects", href: "/#projects" },
  { label: "Studio", href: "/#studio" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHomeRoute = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isHomeRoute || !headerRef.current || prefersReducedMotion()) {
      return;
    }

    registerGsap();
    let hasPlayed = false;
    const el = headerRef.current;

    const ctx = gsap.context(() => {
      gsap.set(el, { y: -18, opacity: 0 });
    });

    const playNav = () => {
      if (hasPlayed) return;
      hasPlayed = true;
      ctx.add(() => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    };

    const introAlreadyDone = Boolean(
      (window as Window & { __tssIntroDone?: boolean }).__tssIntroDone,
    );

    let fallbackTimer: number | undefined;
    if (introAlreadyDone) {
      playNav();
    } else {
      window.addEventListener("tss:intro-done", playNav, { once: true });
      fallbackTimer = window.setTimeout(playNav, 6500);
    }

    return () => {
      window.removeEventListener("tss:intro-done", playNav);
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      ctx.revert();
    };
  }, [isHomeRoute]);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 48);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isSolid = !isHomeRoute || isScrolled || mobileOpen;

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isSolid
          ? "border-b border-sage bg-chalk/95 text-charcoal backdrop-blur-md"
          : "border-b border-white/15 bg-transparent text-white",
      )}
    >
      <Container>
        <nav
          aria-label="Primary Navigation"
          className="flex h-20 items-center justify-between sm:h-[5.25rem] lg:h-24"
        >
          <Link
            href="/"
            aria-label="The Space Studio home"
            className="inline-flex shrink-0 items-center"
          >
            <Image
              src="/assets/horizontallogo.png"
              alt="THE SPACE STUDIO"
              width={2172}
              height={800}
              preload
              className={cn(
                "h-16 w-auto object-contain transition-[filter] duration-300 sm:h-16 lg:h-[4.25rem]",
                !isSolid && "brightness-0 invert",
              )}
            />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200",
                    "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
                    isSolid
                      ? "text-charcoal-muted hover:text-botanical after:bg-botanical"
                      : "text-white/85 hover:text-white after:bg-moss",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center lg:flex">
            <Button
              href="/#contact"
              variant={isSolid ? "primary" : "inverted"}
              className="px-5 py-2.5"
            >
              Free Estimate
            </Button>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              "inline-flex h-12 w-12 items-center justify-center rounded-md border transition-colors lg:hidden",
              isSolid
                ? "border-sage text-botanical hover:border-botanical"
                : "border-white/35 text-white hover:border-white",
            )}
          >
            <span className="sr-only">Toggle navigation</span>
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path d="M6 6L18 18M18 6L6 18" />
              ) : (
                <path d="M3 6.5h18M3 12h18M3 17.5h18" />
              )}
            </svg>
          </button>
        </nav>
      </Container>

      {/* Mobile full-width dropdown drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-sage bg-chalk text-charcoal transition-all duration-300 lg:hidden",
          mobileOpen ? "max-h-[440px] opacity-100" : "max-h-0 border-t-0 opacity-0",
        )}
      >
        <Container className="py-7">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-sage/70 py-3.5 text-sm font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:text-botanical"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button
              href="/#contact"
              variant="primary"
              className="w-full py-4 text-sm tracking-[0.18em]"
              onClick={() => setMobileOpen(false)}
            >
              Free Estimate
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
