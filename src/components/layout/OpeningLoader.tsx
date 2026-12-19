"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

const INTRO_SESSION_KEY = "tss-intro-seen";
const DEV_FORCE_FULL_KEY = "tss-dev-force-full-intro";
const isDev = process.env.NODE_ENV === "development";

interface BlueprintPath {
  id: string;
  d: string;
  group: "structure" | "detail" | "accent";
}

/**
 * Cohesive Living Room Interior Architecture Floor Plan (1440x900).
 * Frames a protected circular safe zone at (720, 450) with r=168
 * so the studio logo emerges cleanly in the centre of the room plan.
 */
const BLUEPRINT_PATHS: BlueprintPath[] = [
  // Architectural sheet border & corner registration marks
  { id: "sheet-frame", d: "M 42 42 H 1398 V 858 H 42 Z", group: "accent" },
  { id: "reg-tl", d: "M 26 72 H 58 M 72 26 V 58", group: "accent" },
  { id: "reg-tr", d: "M 1382 72 H 1414 M 1368 26 V 58", group: "accent" },
  { id: "reg-bl", d: "M 26 828 H 58 M 72 842 V 874", group: "accent" },
  { id: "reg-br", d: "M 1382 828 H 1414 M 1368 842 V 874", group: "accent" },

  // Outer double-line architectural masonry walls of the Living Room
  {
    id: "wall-top-left",
    d: "M 92 400 V 88 H 240 M 92 102 H 240 M 106 400 V 102",
    group: "structure",
  },
  {
    id: "wall-top-span",
    d: "M 510 88 H 930 M 510 102 H 930",
    group: "structure",
  },
  {
    id: "wall-top-right",
    d: "M 1180 88 H 1348 V 360 M 1180 102 H 1334 V 360",
    group: "structure",
  },
  {
    id: "wall-bottom-left",
    d: "M 92 500 V 812 H 480 M 106 500 V 798 H 480",
    group: "structure",
  },
  {
    id: "wall-bottom-right",
    d: "M 960 812 H 1348 V 520 M 960 798 H 1334 V 520",
    group: "structure",
  },

  // Structural columns at room corners
  { id: "col-tl", d: "M 88 84 H 114 V 110 H 88 Z", group: "structure" },
  { id: "col-tr", d: "M 1326 84 H 1352 V 110 H 1326 Z", group: "structure" },
  { id: "col-bl", d: "M 88 790 H 114 V 816 H 88 Z", group: "structure" },
  { id: "col-br", d: "M 1326 790 H 1352 V 816 H 1326 Z", group: "structure" },

  // Panoramic Window Bays (top-left & top-right glazing with mullions)
  {
    id: "window-tl",
    d: "M 240 88 H 510 M 240 95 H 510 M 240 102 H 510 M 330 88 V 102 M 420 88 V 102",
    group: "detail",
  },
  {
    id: "window-tr",
    d: "M 930 88 H 1180 M 930 95 H 1180 M 930 102 H 1180 M 1013 88 V 102 M 1096 88 V 102",
    group: "detail",
  },

  // Balcony French Double Doors (bottom-center opening)
  {
    id: "balcony-frame",
    d: "M 480 798 V 812 M 960 798 V 812 M 580 812 H 860",
    group: "structure",
  },
  {
    id: "balcony-door-l",
    d: "M 480 805 V 705 A 100 100 0 0 1 580 805",
    group: "detail",
  },
  {
    id: "balcony-door-r",
    d: "M 960 805 V 705 A 100 100 0 0 0 860 805",
    group: "detail",
  },

  // Entry Door (right wall)
  {
    id: "entry-door",
    d: "M 1341 360 H 1245 A 96 96 0 0 1 1341 456 M 1334 456 V 520",
    group: "detail",
  },

  // LEFT LOUNGE ZONE: Fireplace Hearth + L-Shaped Sectional Sofa + Armchair
  {
    id: "fireplace-hearth",
    d: "M 106 235 H 152 V 390 H 106 M 114 260 H 142 V 365 H 114 Z",
    group: "detail",
  },
  {
    id: "credenza-left",
    d: "M 106 520 H 154 V 735 H 106 Z",
    group: "detail",
  },
  {
    id: "sectional-sofa",
    d: "M 225 185 H 495 V 270 H 310 V 455 H 225 Z",
    group: "detail",
  },
  {
    id: "sofa-cushions",
    d: "M 250 185 V 255 M 310 185 V 255 M 372 185 V 255 M 434 185 V 255 M 225 320 H 295 M 225 388 H 295",
    group: "accent",
  },
  {
    id: "lounge-armchair",
    d: "M 235 555 H 335 V 650 H 235 Z M 248 568 H 322 V 632 H 248",
    group: "detail",
  },
  {
    id: "side-table-lamp",
    d: "M 190 485 A 22 22 0 1 0 234 485 A 22 22 0 1 0 190 485",
    group: "accent",
  },
  {
    id: "lounge-rug",
    d: "M 205 165 H 525 V 675 H 205 Z",
    group: "accent",
  },

  // TOP GALLERY ZONE: Console, Art Wall & Ceiling Soffit (above safe zone)
  {
    id: "gallery-console",
    d: "M 590 116 H 850 V 162 H 590 Z",
    group: "detail",
  },
  {
    id: "gallery-soffit",
    d: "M 560 205 H 880",
    group: "accent",
  },
  {
    id: "gallery-sconces",
    d: "M 635 139 A 8 8 0 1 0 651 139 A 8 8 0 1 0 635 139 M 789 139 A 8 8 0 1 0 805 139 A 8 8 0 1 0 789 139",
    group: "accent",
  },

  // RIGHT ZONE: Dining Table + 6 Chairs + Sculptural Planter + Reading Nook
  {
    id: "dining-table",
    d: "M 980 205 H 1220 V 325 H 980 Z",
    group: "detail",
  },
  {
    id: "dining-chairs-north",
    d: "M 1005 178 H 1045 V 197 H 1005 Z M 1080 178 H 1120 V 197 H 1080 Z M 1155 178 H 1195 V 197 H 1155 Z",
    group: "detail",
  },
  {
    id: "dining-chairs-south",
    d: "M 1005 333 H 1045 V 352 H 1005 Z M 1080 333 H 1120 V 352 H 1080 Z M 1155 333 H 1195 V 352 H 1155 Z",
    group: "detail",
  },
  {
    id: "dining-chairs-ends",
    d: "M 952 245 H 972 V 285 H 952 Z M 1228 245 H 1248 V 285 H 1228 Z",
    group: "detail",
  },
  {
    id: "reading-chaise",
    d: "M 995 545 H 1195 V 635 H 995 Z M 1135 545 V 635",
    group: "detail",
  },
  {
    id: "reading-table",
    d: "M 1220 572 A 26 26 0 1 0 1272 572 A 26 26 0 1 0 1220 572",
    group: "detail",
  },
  {
    id: "planter-br",
    d: "M 1255 715 A 32 32 0 1 0 1319 715 A 32 32 0 1 0 1255 715 M 1287 683 V 747 M 1255 715 H 1319",
    group: "accent",
  },

  // Architectural outer dimension lines with 45-degree ticks
  {
    id: "dim-top",
    d: "M 92 62 H 1348 M 86 68 L 98 56 M 1342 68 L 1354 56 M 504 68 L 516 56 M 924 68 L 936 56",
    group: "accent",
  },
  {
    id: "dim-left",
    d: "M 66 88 V 812 M 60 94 L 72 82 M 60 818 L 72 806",
    group: "accent",
  },
];

/**
 * Mobile portrait Living Room Interior Architecture Floor Plan (600x1000).
 * Preserves a clean circular safe zone at (300, 500) with r=118
 * so the studio logo sits cleanly in the centre on mobile screens.
 */
const MOBILE_BLUEPRINT_PATHS: BlueprintPath[] = [
  // Architectural sheet border & corner registration marks
  { id: "m-sheet-frame", d: "M 24 24 H 576 V 976 H 24 Z", group: "accent" },
  { id: "m-reg-tl", d: "M 14 44 H 34 M 44 14 V 34", group: "accent" },
  { id: "m-reg-tr", d: "M 566 44 H 586 M 556 14 V 34", group: "accent" },
  { id: "m-reg-bl", d: "M 14 956 H 34 M 44 966 V 986", group: "accent" },
  { id: "m-reg-br", d: "M 566 956 H 586 M 556 966 V 986", group: "accent" },

  // Outer double-line masonry walls of the Living Room
  {
    id: "m-wall-top",
    d: "M 56 440 V 64 H 170 M 66 440 V 74 H 170 M 430 64 H 544 V 440 M 430 74 H 534 V 440",
    group: "structure",
  },
  {
    id: "m-wall-bottom",
    d: "M 56 560 V 936 H 190 M 66 560 V 926 H 190 M 410 936 H 544 V 560 M 410 926 H 534 V 560",
    group: "structure",
  },

  // Structural corner columns
  { id: "m-col-tl", d: "M 52 60 H 72 V 80 H 52 Z", group: "structure" },
  { id: "m-col-tr", d: "M 528 60 H 548 V 80 H 528 Z", group: "structure" },
  { id: "m-col-bl", d: "M 52 920 H 72 V 940 H 52 Z", group: "structure" },
  { id: "m-col-br", d: "M 528 920 H 548 V 940 H 528 Z", group: "structure" },

  // Panoramic top window bay with mullions
  {
    id: "m-window-top",
    d: "M 170 64 H 430 M 170 69 H 430 M 170 74 H 430 M 256 64 V 74 M 344 64 V 74",
    group: "detail",
  },

  // Balcony French double doors (bottom wall)
  {
    id: "m-balcony-frame",
    d: "M 190 926 V 936 M 410 926 V 936 M 245 936 H 355",
    group: "structure",
  },
  {
    id: "m-balcony-door-l",
    d: "M 190 931 V 856 A 75 75 0 0 1 265 931",
    group: "detail",
  },
  {
    id: "m-balcony-door-r",
    d: "M 410 931 V 856 A 75 75 0 0 0 335 931",
    group: "detail",
  },

  // UPPER ZONE (y: 105..355): Living Room Sectional Sofa, Fireplace & Rug
  {
    id: "m-fireplace",
    d: "M 66 140 H 102 V 270 H 66 M 72 162 H 94 V 248 H 72 Z",
    group: "detail",
  },
  {
    id: "m-sofa",
    d: "M 175 135 H 460 V 205 H 255 V 325 H 175 Z",
    group: "detail",
  },
  {
    id: "m-sofa-cushions",
    d: "M 205 135 V 195 M 270 135 V 195 M 335 135 V 195 M 400 135 V 195 M 175 245 H 245 M 175 285 H 245",
    group: "accent",
  },
  {
    id: "m-coffee-table",
    d: "M 295 235 H 425 V 305 H 295 Z",
    group: "detail",
  },
  {
    id: "m-upper-rug",
    d: "M 155 118 H 480 V 345 H 155 Z",
    group: "accent",
  },

  // LOWER ZONE (y: 645..870): Dining Table, Reading Armchair, Credenza & Planter
  {
    id: "m-dining-table",
    d: "M 120 670 H 295 V 765 H 120 Z",
    group: "detail",
  },
  {
    id: "m-dining-chairs",
    d: "M 140 648 H 178 V 664 H 140 Z M 235 648 H 273 V 664 H 235 Z M 140 771 H 178 V 787 H 140 Z M 235 771 H 273 V 787 H 235 Z",
    group: "detail",
  },
  {
    id: "m-armchair",
    d: "M 360 665 H 450 V 750 H 360 Z M 372 677 H 438 V 734 H 372",
    group: "detail",
  },
  {
    id: "m-side-table",
    d: "M 465 692 A 20 20 0 1 0 505 692 A 20 20 0 1 0 465 692",
    group: "accent",
  },
  {
    id: "m-planter",
    d: "M 455 835 A 26 26 0 1 0 507 835 A 26 26 0 1 0 455 835 M 481 809 V 861 M 455 835 H 507",
    group: "accent",
  },
  {
    id: "m-credenza",
    d: "M 66 645 H 96 V 810 H 66 Z",
    group: "detail",
  },

  // Outer architectural dimension lines
  {
    id: "m-dim-top",
    d: "M 56 44 H 544 M 51 49 L 61 39 M 539 49 L 549 39",
    group: "accent",
  },
  {
    id: "m-dim-left",
    d: "M 40 64 V 936 M 35 69 L 45 59 M 35 941 L 45 931",
    group: "accent",
  },
];

function BlueprintHalfStage({
  half,
  maskId,
}: {
  half: "top" | "bottom";
  maskId: string;
}) {
  return (
    <div
      className={
        half === "top"
          ? "pointer-events-none absolute inset-x-0 top-0 flex h-[200%] items-center justify-center"
          : "pointer-events-none absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center"
      }
    >
      {/* Desktop / Tablet Architectural Living Room Blueprint SVG */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 z-10 hidden h-full w-full md:block"
      >
        <defs>
          {/* Explicit protected safe zone around the central logo */}
          <mask id={maskId}>
            <rect x="0" y="0" width="1440" height="900" fill="white" />
            <circle cx="720" cy="450" r="168" fill="black" />
          </mask>
        </defs>

        <g className="preloader-bp-canvas opacity-0" mask={`url(#${maskId})`}>
          {BLUEPRINT_PATHS.map((item) => {
            const stroke =
              item.group === "structure"
                ? "#F3F1E8"
                : item.group === "detail"
                  ? "#D9DFD3"
                  : "#B7C96B";
            const strokeWidth =
              item.group === "structure"
                ? "1.4"
                : item.group === "detail"
                  ? "0.95"
                  : "0.75";
            const strokeOpacity =
              item.group === "structure"
                ? "0.76"
                : item.group === "detail"
                  ? "0.52"
                  : "0.44";

            return (
              <path
                key={`${half}-${item.id}`}
                d={item.d}
                fill="none"
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeOpacity={strokeOpacity}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`preloader-bp-path preloader-bp-${item.group}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Mobile Portrait Architectural Living Room Blueprint SVG */}
      <svg
        viewBox="0 0 600 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 z-10 block h-full w-full md:hidden"
      >
        <defs>
          <mask id={`${maskId}-mobile`}>
            <rect x="0" y="0" width="600" height="1000" fill="white" />
            <circle cx="300" cy="500" r="118" fill="black" />
          </mask>
        </defs>

        <g
          className="preloader-bp-canvas opacity-0"
          mask={`url(#${maskId}-mobile)`}
        >
          {MOBILE_BLUEPRINT_PATHS.map((item) => {
            const stroke =
              item.group === "structure"
                ? "#F3F1E8"
                : item.group === "detail"
                  ? "#D9DFD3"
                  : "#B7C96B";
            const strokeWidth =
              item.group === "structure"
                ? "1.35"
                : item.group === "detail"
                  ? "0.95"
                  : "0.75";
            const strokeOpacity =
              item.group === "structure"
                ? "0.76"
                : item.group === "detail"
                  ? "0.52"
                  : "0.44";

            return (
              <path
                key={`${half}-${item.id}`}
                d={item.d}
                fill="none"
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeOpacity={strokeOpacity}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`preloader-bp-path preloader-bp-${item.group}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Central Studio Logo with subtle outer architectural halo ring */}
      <div className="relative z-20 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="preloader-logo-halo pointer-events-none absolute h-44 w-44 rounded-full border border-chalk/35 opacity-0 sm:h-56 sm:w-56 lg:h-[236px] lg:w-[236px]"
        />
        <div className="preloader-logo-wrap relative flex h-36 w-36 items-center justify-center rounded-full bg-chalk p-1.5 opacity-0 shadow-lg ring-1 ring-chalk/85 sm:h-48 sm:w-48 lg:h-[208px] lg:w-[208px]">
          <div className="relative h-full w-full overflow-hidden rounded-full bg-botanical">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logodemo.png"
              alt="THE SPACE STUDIO"
              width={1254}
              height={1254}
              loading="eager"
              decoding="sync"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function signalIntroDone() {
  if (typeof window !== "undefined") {
    (window as Window & { __tssIntroDone?: boolean }).__tssIntroDone = true;
    window.dispatchEvent(new CustomEvent("tss:intro-done"));
  }
}

export function OpeningLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const upperPanelRef = useRef<HTMLDivElement>(null);
  const lowerPanelRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const [isDone, setIsDone] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const [reducedMotionActive, setReducedMotionActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const forceFullInDev =
      isDev &&
      (window.sessionStorage.getItem(DEV_FORCE_FULL_KEY) === "1" ||
        new URLSearchParams(window.location.search).get("preview-intro") === "1");

    const alreadySeen =
      !isDev && window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";

    if (alreadySeen) {
      if (rootRef.current) {
        rootRef.current.style.display = "none";
      }
      signalIntroDone();
      const rafId = window.requestAnimationFrame(() => setIsDone(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const osReducedMotion = prefersReducedMotion();

    if (osReducedMotion && !forceFullInDev) {
      registerGsap();
      let isUnmounted = false;
      let dismissed = false;

      const rafBanner = window.requestAnimationFrame(() =>
        setReducedMotionActive(true),
      );

      const dismissSimple = () => {
        if (isUnmounted || dismissed) return;
        dismissed = true;
        window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        if (!rootRef.current) {
          setIsDone(true);
          return;
        }
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            signalIntroDone();
            if (!isUnmounted) setIsDone(true);
          },
        });
      };

      gsap.set(".preloader-logo-wrap", { opacity: 1, scale: 1 });
      window.addEventListener("tss:hero-ready", dismissSimple, { once: true });
      const safetyTimer = window.setTimeout(dismissSimple, 1100);

      return () => {
        isUnmounted = true;
        window.cancelAnimationFrame(rafBanner);
        window.removeEventListener("tss:hero-ready", dismissSimple);
        window.clearTimeout(safetyTimer);
      };
    }

    registerGsap();

    let isUnmounted = false;
    let heroReady = document.readyState === "complete";
    let introComplete = false;
    let splitStarted = false;
    let splitTl: gsap.core.Timeline | null = null;

    const triggerSplit = () => {
      if (isUnmounted || splitStarted || !heroReady || !introComplete) {
        return;
      }
      splitStarted = true;
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");

      splitTl = gsap.timeline({
        onComplete: () => {
          signalIntroDone();
          if (!isUnmounted) {
            setIsDone(true);
          }
        },
      });

      // Slice cut line across center right before panels glide apart
      splitTl
        .fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.9, duration: 0.22, ease: "power2.inOut" },
          0,
        )
        .to(
          dividerRef.current,
          { opacity: 0, duration: 0.2, ease: "power1.out" },
          0.2,
        )
        .to(
          upperPanelRef.current,
          {
            yPercent: -100,
            duration: 0.95,
            ease: "power3.inOut",
            force3D: true,
          },
          0.15,
        )
        .to(
          lowerPanelRef.current,
          {
            yPercent: 100,
            duration: 0.95,
            ease: "power3.inOut",
            force3D: true,
          },
          0.15,
        );
    };

    const handleHeroReady = () => {
      heroReady = true;
      triggerSplit();
    };

    const handleWindowLoad = () => {
      heroReady = true;
      triggerSplit();
    };

    window.addEventListener("tss:hero-ready", handleHeroReady, { once: true });
    window.addEventListener("load", handleWindowLoad, { once: true });

    const ctx = gsap.context(() => {
      const structurePaths = gsap.utils.toArray<SVGPathElement>(
        ".preloader-bp-structure",
      );
      const detailPaths = gsap.utils.toArray<SVGPathElement>(
        ".preloader-bp-detail",
      );
      const accentPaths = gsap.utils.toArray<SVGPathElement>(
        ".preloader-bp-accent",
      );
      const allPaths = [...structurePaths, ...detailPaths, ...accentPaths];

      allPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.set(".preloader-bp-canvas", { opacity: 1 });
      gsap.set(".preloader-logo-wrap", { scale: 0.8, opacity: 0 });
      gsap.set(".preloader-logo-halo", { scale: 0.72, opacity: 0 });
      gsap.set([upperPanelRef.current, lowerPanelRef.current], { yPercent: 0 });

      const master = gsap.timeline();

      // 0.0s - 0.5s: Plain Botanical Green opening
      // 0.5s - 2.55s: Living room blueprint draws progressively
      master
        .to(
          structurePaths,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            stagger: { amount: 0.5, from: "start" },
            ease: "power2.inOut",
          },
          0.5,
        )
        .to(
          detailPaths,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            stagger: { amount: 0.6, from: "random" },
            ease: "power2.inOut",
          },
          0.9,
        )
        .to(
          accentPaths,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: { amount: 0.32, from: "start" },
            ease: "power2.out",
          },
          1.55,
        )

        // 2.55s - 2.9s: Blueprint settles
        .to(
          ".preloader-bp-path",
          {
            strokeOpacity: 0.34,
            duration: 0.38,
            ease: "power2.out",
          },
          2.55,
        )

        // 2.9s - 3.65s: Central logo & outer halo animate in smoothly
        .fromTo(
          ".preloader-logo-halo",
          { opacity: 0, scale: 0.72 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          2.85,
        )
        .fromTo(
          ".preloader-logo-wrap",
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          2.9,
        )

        // 3.65s - 4.1s: 0.45s hold before horizontal cut & split
        .call(
          () => {
            introComplete = true;
            triggerSplit();
          },
          undefined,
          4.1,
        );
    }, rootRef);

    const maxSafetyTimer = window.setTimeout(() => {
      heroReady = true;
      introComplete = true;
      triggerSplit();
    }, 7500);

    return () => {
      isUnmounted = true;
      window.removeEventListener("tss:hero-ready", handleHeroReady);
      window.removeEventListener("load", handleWindowLoad);
      window.clearTimeout(maxSafetyTimer);
      splitTl?.kill();
      ctx.revert();
    };
  }, [replayNonce]);

  const handleDevPreviewFull = () => {
    window.sessionStorage.setItem(DEV_FORCE_FULL_KEY, "1");
    setReducedMotionActive(false);
    setIsDone(false);
    setReplayNonce((n) => n + 1);
  };

  if (isDone) {
    if (isDev && reducedMotionActive) {
      return (
        <button
          type="button"
          onClick={handleDevPreviewFull}
          className="fixed bottom-4 left-4 z-[70] border border-chalk/30 bg-botanical/95 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-chalk shadow-md backdrop-blur-sm hover:bg-forest cursor-pointer"
        >
          OS Reduced Motion Active &middot; Preview Full Intro
        </button>
      );
    }
    return null;
  }

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading The Space Studio"
      className="fixed inset-0 z-[70] touch-none overflow-hidden select-none"
    >
      {/* Upper split panel (no center border initially) */}
      <div
        ref={upperPanelRef}
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-botanical will-change-transform"
      >
        <BlueprintHalfStage half="top" maskId="tss-bp-safe-top" />
      </div>

      {/* Lower split panel (no center border initially) */}
      <div
        ref={lowerPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-botanical will-change-transform"
      >
        <BlueprintHalfStage half="bottom" maskId="tss-bp-safe-bottom" />
      </div>

      {/* Horizontal cut line — hidden until split begins */}
      <span
        ref={dividerRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 left-0 z-30 h-px -translate-y-1/2 scale-x-0 bg-chalk/85 opacity-0"
      />
    </div>
  );
}
