"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { cn } from "@/lib/cn";
import {
  HERO_FRAME_COUNT,
  HERO_FRAME_HEIGHT,
  HERO_FRAME_WIDTH,
  buildFrameLoadOrder,
  drawImageCover,
  getHeroFramePath,
} from "@/lib/frames";
import { createGsapContext, gsap, prefersReducedMotion } from "@/lib/gsap";

export interface FrameLoadProgress {
  loaded: number;
  total: number;
  percent: number;
  firstFrameReady: boolean;
  isComplete: boolean;
}

interface FrameSequenceCanvasProps {
  triggerRef: RefObject<HTMLElement | null>;
  frameCount?: number;
  getFramePath?: (frameNumber: number) => string;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  onLoadProgress?: (progress: FrameLoadProgress) => void;
  onFrameChange?: (frameNumber: number) => void;
  className?: string;
  ariaLabel?: string;
}

interface NavigatorConnection {
  saveData?: boolean;
}

function getResponsiveFrameStep(): number {
  if (typeof window === "undefined") {
    return 1;
  }

  const connection = (navigator as Navigator & { connection?: NavigatorConnection })
    .connection;
  if (connection?.saveData) {
    return 3;
  }

  if (window.innerWidth < 768) {
    return 2;
  }

  return 1;
}

function getResponsiveScrollDistance(): number {
  if (typeof window === "undefined") {
    return 2400;
  }

  const viewportHeight = Math.max(window.innerHeight, 600);
  if (window.innerWidth < 768) {
    return Math.round(viewportHeight * 2.1);
  }
  if (window.innerWidth < 1024) {
    return Math.round(viewportHeight * 2.6);
  }
  return Math.round(viewportHeight * 3.1);
}

export function FrameSequenceCanvas({
  triggerRef,
  frameCount = HERO_FRAME_COUNT,
  getFramePath = getHeroFramePath,
  intrinsicWidth = HERO_FRAME_WIDTH,
  intrinsicHeight = HERO_FRAME_HEIGHT,
  onLoadProgress,
  onFrameChange,
  className,
  ariaLabel = "Sequential interior architecture frame canvas",
}: FrameSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onLoadProgressRef = useRef(onLoadProgress);
  const onFrameChangeRef = useRef(onFrameChange);

  useEffect(() => {
    onLoadProgressRef.current = onLoadProgress;
  }, [onLoadProgress]);

  useEffect(() => {
    onFrameChangeRef.current = onFrameChange;
  }, [onFrameChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = triggerRef.current;
    if (!canvas || !triggerEl) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let isCancelled = false;
    let firstFrameReady = false;
    let currentFrame = 1;
    let lastDrawnFrame = -1;
    let displayWidth = 0;
    let displayHeight = 0;

    const loadedImages = new Map<number, HTMLImageElement>();
    const failedFrames = new Set<number>();
    const inFlightImages = new Set<HTMLImageElement>();

    const reducedMotion = prefersReducedMotion();
    const frameStep = getResponsiveFrameStep();
    const loadQueue = reducedMotion
      ? [1]
      : buildFrameLoadOrder(frameCount, frameStep, 24);
    const totalToLoad = loadQueue.length;
    let settledCount = 0;

    const findNearestLoadedImage = (targetFrame: number): HTMLImageElement | null => {
      const exact = loadedImages.get(targetFrame);
      if (exact && exact.complete && exact.naturalWidth > 0) {
        return exact;
      }

      for (let offset = 1; offset < frameCount; offset += 1) {
        const lower = targetFrame - offset;
        if (lower >= 1) {
          const lowerImg = loadedImages.get(lower);
          if (lowerImg && lowerImg.complete && lowerImg.naturalWidth > 0) {
            return lowerImg;
          }
        }

        const upper = targetFrame + offset;
        if (upper <= frameCount) {
          const upperImg = loadedImages.get(upper);
          if (upperImg && upperImg.complete && upperImg.naturalWidth > 0) {
            return upperImg;
          }
        }
      }

      return null;
    };

    const syncCanvasDimensions = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      displayWidth = Math.max(1, Math.floor(rect.width));
      displayHeight = Math.max(1, Math.floor(rect.height));

      const targetWidth = Math.floor(displayWidth * dpr);
      const targetHeight = Math.floor(displayHeight * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const renderFrame = (force = false) => {
      if (isCancelled || displayWidth <= 0 || displayHeight <= 0) {
        return;
      }

      const img = findNearestLoadedImage(currentFrame);
      if (!img) {
        return;
      }

      if (!force && lastDrawnFrame === currentFrame && loadedImages.has(currentFrame)) {
        return;
      }

      drawImageCover(context, img, displayWidth, displayHeight);
      lastDrawnFrame = currentFrame;
    };

    const reportProgress = () => {
      const percent =
        totalToLoad > 0 ? Math.min(100, Math.round((settledCount / totalToLoad) * 100)) : 100;

      onLoadProgressRef.current?.({
        loaded: settledCount,
        total: totalToLoad,
        percent,
        firstFrameReady,
        isComplete: settledCount >= totalToLoad,
      });
    };

    const loadSingleFrame = (frameNumber: number): Promise<void> =>
      new Promise((resolve) => {
        if (isCancelled) {
          resolve();
          return;
        }

        const img = new Image();
        img.decoding = "async";
        inFlightImages.add(img);

        const cleanup = () => {
          img.onload = null;
          img.onerror = null;
          inFlightImages.delete(img);
        };

        img.onload = () => {
          cleanup();
          if (isCancelled) {
            resolve();
            return;
          }

          if (img.naturalWidth > 0) {
            loadedImages.set(frameNumber, img);
            if (frameNumber === 1) {
              firstFrameReady = true;
              renderFrame(true);
            } else if (Math.abs(frameNumber - currentFrame) <= frameStep) {
              renderFrame(true);
            }
          } else {
            failedFrames.add(frameNumber);
          }

          settledCount += 1;
          reportProgress();
          resolve();
        };

        img.onerror = () => {
          cleanup();
          if (isCancelled) {
            resolve();
            return;
          }

          failedFrames.add(frameNumber);
          settledCount += 1;
          reportProgress();
          resolve();
        };

        img.src = getFramePath(frameNumber);
      });

    const startProgressivePreload = async () => {
      // Load frame 1 immediately so the Hero appears without blocking.
      await loadSingleFrame(loadQueue[0]);
      if (isCancelled || loadQueue.length <= 1) {
        return;
      }

      // Load remaining prioritized frames using a bounded worker pool.
      const remainingQueue = loadQueue.slice(1);
      let cursor = 0;
      const concurrency = window.innerWidth < 768 ? 4 : 6;

      const worker = async () => {
        while (!isCancelled) {
          const nextIndex = cursor;
          cursor += 1;
          if (nextIndex >= remainingQueue.length) {
            break;
          }
          await loadSingleFrame(remainingQueue[nextIndex]);
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(concurrency, remainingQueue.length) }, () =>
          worker(),
        ),
      );
    };

    syncCanvasDimensions();
    reportProgress();
    void startProgressivePreload();

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasDimensions();
      renderFrame(true);
    });
    resizeObserver.observe(canvas);

    let gsapCtx: gsap.Context | null = null;
    if (!reducedMotion) {
      gsapCtx = createGsapContext(triggerRef, () => {
        const playhead = { frame: 1 };

        gsap.to(playhead, {
          frame: frameCount,
          snap: "frame",
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top top",
            end: () => `+=${getResponsiveScrollDistance()}`,
            scrub: 0.5,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const nextFrame = Math.min(
              Math.max(Math.round(playhead.frame), 1),
              frameCount,
            );
            if (nextFrame !== currentFrame) {
              currentFrame = nextFrame;
              renderFrame();
              onFrameChangeRef.current?.(nextFrame);
            }
          },
        });
      });
    }

    return () => {
      isCancelled = true;
      resizeObserver.disconnect();
      gsapCtx?.revert();
      inFlightImages.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
      inFlightImages.clear();
      loadedImages.clear();
      failedFrames.clear();
    };
  }, [frameCount, getFramePath, triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      width={intrinsicWidth}
      height={intrinsicHeight}
      data-hero-canvas
      data-frame-count={frameCount}
      aria-label={ariaLabel}
      className={cn("block h-full w-full", className)}
    />
  );
}
