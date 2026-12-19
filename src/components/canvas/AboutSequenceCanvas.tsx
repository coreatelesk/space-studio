"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { STUDIO_CONFIG } from "@/config/studio";
import { cn } from "@/lib/cn";
import { buildFrameLoadOrder, drawImageCover } from "@/lib/frames";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

interface AboutSequenceCanvasProps {
  triggerRef: RefObject<HTMLElement | null>;
  onChapterChange?: (chapterIndex: number) => void;
  onProgressChange?: (progress: number) => void;
  className?: string;
}

function getAboutFramePath(frameNumber: number): string {
  const { basePath, framePrefix, frameExtension } = STUDIO_CONFIG.aboutSequence;
  const clamped = Math.max(1, Math.round(frameNumber));
  return `${basePath}/${framePrefix}${String(clamped).padStart(4, "0")}${frameExtension}`;
}

function drawArchitecturalFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  stillImage: HTMLImageElement | null,
): void {
  // Base botanical -> soft chalk transition
  ctx.fillStyle = "#173F35";
  ctx.fillRect(0, 0, width, height);

  // Chapter 4 / 3 image reveal via growing architectural aperture
  if (stillImage && stillImage.complete && stillImage.naturalWidth > 0) {
    const revealAmount = Math.min(1, Math.max(0, (progress - 0.18) / 0.72));
    if (revealAmount > 0.01) {
      ctx.save();
      const padX = (1 - revealAmount) * width * 0.28;
      const padY = (1 - revealAmount) * height * 0.24;
      ctx.beginPath();
      ctx.rect(padX, padY, width - padX * 2, height - padY * 2);
      ctx.clip();
      ctx.globalAlpha = 0.25 + revealAmount * 0.75;
      drawImageCover(ctx, stillImage, width, height);

      // Subtle botanical tint that lifts as lighting settles
      ctx.globalAlpha = Math.max(0.08, (1 - revealAmount) * 0.55);
      ctx.fillStyle = "#173F35";
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  // Chapter 1: Architectural drafting grid & proportion arcs (fades as room reveals)
  const lineAlpha = Math.max(0.12, 0.8 - progress * 0.6);
  ctx.save();
  ctx.strokeStyle = `rgba(243, 241, 232, ${lineAlpha})`;
  ctx.lineWidth = 1;

  const cols = 4;
  const rows = 3;
  for (let i = 1; i < cols; i += 1) {
    const x = (width / cols) * i;
    const lineEndY = height * Math.min(1, progress * 2.4 + 0.25);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, lineEndY);
    ctx.stroke();
  }

  for (let j = 1; j < rows; j += 1) {
    const y = (height / rows) * j;
    const lineEndX = width * Math.min(1, progress * 2.2 + 0.3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(lineEndX, y);
    ctx.stroke();
  }

  // Golden proportion framing border
  const margin = Math.min(width, height) * 0.075;
  ctx.strokeStyle = `rgba(183, 201, 107, ${Math.min(0.85, 0.35 + progress * 0.5)})`;
  ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

  // Subtle architectural elevation arc
  const arcRadius = Math.min(width, height) * 0.28;
  ctx.beginPath();
  ctx.arc(
    width * 0.5,
    height * 0.5,
    arcRadius,
    -Math.PI * 0.5,
    -Math.PI * 0.5 + Math.PI * 2 * Math.min(1, progress * 1.15 + 0.15),
  );
  ctx.stroke();
  ctx.restore();
}

export function AboutSequenceCanvas({
  triggerRef,
  onChapterChange,
  onProgressChange,
  className,
}: AboutSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onChapterChangeRef = useRef(onChapterChange);
  const onProgressChangeRef = useRef(onProgressChange);

  useEffect(() => {
    onChapterChangeRef.current = onChapterChange;
  }, [onChapterChange]);

  useEffect(() => {
    onProgressChangeRef.current = onProgressChange;
  }, [onProgressChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = triggerRef.current;
    if (!canvas || !triggerEl) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let isCancelled = false;
    let displayWidth = 0;
    let displayHeight = 0;
    let currentProgress = prefersReducedMotion() ? 0.88 : 0;
    let lastChapter = -1;

    const { frameCount, fallbackStillPath } = STUDIO_CONFIG.aboutSequence;
    const hasDedicatedFrames = frameCount > 0;
    const loadedFrames = new Map<number, HTMLImageElement>();
    let fallbackStill: HTMLImageElement | null = null;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      displayWidth = Math.max(1, Math.floor(rect.width));
      displayHeight = Math.max(1, Math.floor(rect.height));

      const targetW = Math.floor(displayWidth * dpr);
      const targetH = Math.floor(displayHeight * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderAtProgress = (progress: number) => {
      if (isCancelled || displayWidth <= 0 || displayHeight <= 0) {
        return;
      }

      if (hasDedicatedFrames) {
        const targetFrame = Math.min(
          frameCount,
          Math.max(1, Math.round(1 + progress * (frameCount - 1))),
        );
        const exact = loadedFrames.get(targetFrame);
        if (exact && exact.complete && exact.naturalWidth > 0) {
          drawImageCover(ctx, exact, displayWidth, displayHeight);
        } else {
          for (let offset = 1; offset < frameCount; offset += 1) {
            const candidate =
              loadedFrames.get(targetFrame - offset) ??
              loadedFrames.get(targetFrame + offset);
            if (candidate && candidate.complete && candidate.naturalWidth > 0) {
              drawImageCover(ctx, candidate, displayWidth, displayHeight);
              break;
            }
          }
        }
      } else {
        drawArchitecturalFallback(
          ctx,
          displayWidth,
          displayHeight,
          progress,
          fallbackStill,
        );
      }
    };

    syncCanvasSize();

    if (hasDedicatedFrames) {
      const order = prefersReducedMotion()
        ? [1]
        : buildFrameLoadOrder(frameCount, window.innerWidth < 768 ? 2 : 1, 16);

      const loadOne = (num: number) =>
        new Promise<void>((resolve) => {
          if (isCancelled) {
            resolve();
            return;
          }
          const img = new Image();
          img.decoding = "async";
          img.onload = () => {
            if (!isCancelled && img.naturalWidth > 0) {
              loadedFrames.set(num, img);
              if (num === 1) {
                renderAtProgress(currentProgress);
              }
            }
            resolve();
          };
          img.onerror = () => resolve();
          img.src = getAboutFramePath(num);
        });

      void (async () => {
        await loadOne(order[0]);
        for (const num of order.slice(1)) {
          if (isCancelled) break;
          await loadOne(num);
        }
      })();
    } else {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (!isCancelled && img.naturalWidth > 0) {
          fallbackStill = img;
          renderAtProgress(currentProgress);
        }
      };
      img.src = fallbackStillPath;
      renderAtProgress(currentProgress);
    }

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
      renderAtProgress(currentProgress);
    });
    resizeObserver.observe(canvas);

    let gsapCtx: gsap.Context | null = null;
    if (!prefersReducedMotion()) {
      gsapCtx = createGsapContext(triggerRef, () => {
        const playhead = { progress: 0 };

        gsap.to(playhead, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top top",
            end: () =>
              `+=${Math.round(
                Math.max(window.innerHeight, 600) *
                  (window.innerWidth < 768 ? 1.4 : 1.9),
              )}`,
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            currentProgress = playhead.progress;
            renderAtProgress(currentProgress);
            onProgressChangeRef.current?.(currentProgress);

            const nextChapter = Math.min(3, Math.floor(currentProgress * 4));
            if (nextChapter !== lastChapter) {
              lastChapter = nextChapter;
              onChapterChangeRef.current?.(nextChapter);
            }
          },
        });
      });
    }

    return () => {
      isCancelled = true;
      resizeObserver.disconnect();
      gsapCtx?.revert();
      loadedFrames.clear();
    };
  }, [triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      width={1280}
      height={800}
      data-about-canvas
      aria-label="The Space Studio spatial philosophy architectural sequence"
      className={cn("block h-full w-full", className)}
    />
  );
}
