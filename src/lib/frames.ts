export const HERO_FRAME_COUNT = 238;
export const HERO_FRAME_WIDTH = 1280;
export const HERO_FRAME_HEIGHT = 720;
export const HERO_FRAME_BASE_PATH = "/frames/frames1";
export const HERO_FRAME_PREFIX = "frames1_";
export const HERO_FRAME_EXTENSION = ".jpg";

/**
 * Returns the public URL for a 1-based frame index (1..238).
 */
export function getHeroFramePath(frameNumber: number): string {
  const clamped = Math.min(Math.max(Math.round(frameNumber), 1), HERO_FRAME_COUNT);
  const padded = String(clamped).padStart(4, "0");
  return `${HERO_FRAME_BASE_PATH}/${HERO_FRAME_PREFIX}${padded}${HERO_FRAME_EXTENSION}`;
}

/**
 * Generates an ordered list of 1-based frame numbers to preload.
 * Guarantees frame 1 and the final frame are always included.
 */
export function buildFrameLoadOrder(
  totalFrames: number,
  step = 1,
  priorityHeadCount = 24,
): number[] {
  const safeStep = Math.max(1, Math.floor(step));
  const targetSet = new Set<number>([1, totalFrames]);

  for (let frame = 1; frame <= totalFrames; frame += safeStep) {
    targetSet.add(frame);
  }

  const ordered: number[] = [1];

  // Prioritise initial visible frames first, plus the final frame.
  for (let frame = 2; frame <= Math.min(priorityHeadCount, totalFrames); frame += 1) {
    if (targetSet.has(frame)) {
      ordered.push(frame);
    }
  }

  if (totalFrames > 1 && !ordered.includes(totalFrames)) {
    ordered.push(totalFrames);
  }

  // Spread keyframe milestones next so fast initial scrubs still have coverage.
  const stride = Math.max(safeStep * 8, 12);
  for (let frame = priorityHeadCount + 1; frame < totalFrames; frame += stride) {
    if (targetSet.has(frame) && !ordered.includes(frame)) {
      ordered.push(frame);
    }
  }

  // Fill remaining target frames in sequence.
  for (let frame = 2; frame < totalFrames; frame += 1) {
    if (targetSet.has(frame) && !ordered.includes(frame)) {
      ordered.push(frame);
    }
  }

  return ordered;
}

/**
 * Draws a loaded image onto a canvas using object-cover proportions so
 * 16:9 frames fill any responsive viewport cleanly without distortion.
 */
export function drawImageCover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
): void {
  if (!image.complete || image.naturalWidth <= 0 || image.naturalHeight <= 0) {
    return;
  }

  if (canvasWidth <= 0 || canvasHeight <= 0) {
    return;
  }

  const imgWidth = image.naturalWidth;
  const imgHeight = image.naturalHeight;

  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;
  const offsetX = (canvasWidth - drawWidth) / 2;
  const offsetY = (canvasHeight - drawHeight) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}
