"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 80;
const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 720;
const FRAME_ASPECT = FRAME_WIDTH / FRAME_HEIGHT;
const MAX_DPR = 2;

function frameSrc(index: number) {
  return `/images/hero-sequence/frame-${String(index + 1).padStart(3, "0")}.jpg`;
}

type HeroSequenceProps = {
  progressRef: React.MutableRefObject<number>;
  active: boolean;
  className?: string;
};

/**
 * Draws a preloaded JPEG frame sequence full-bleed over its container,
 * picking the frame that matches scroll progress (0..1) every animation
 * frame. Frames are loaded AND fully decoded (via decode(), not just
 * onload) before being marked usable, so drawImage is always instant —
 * that's what keeps scrubbing free of any blank/black flash, unlike
 * swapping an <img>'s src, which can show a gap while the browser decodes
 * the new bitmap. The canvas is sized to the container's actual pixel size
 * (not the source frame's) and each frame is cropped with cover-fit math
 * before drawing, so filling a full-width/height hero doesn't just stretch
 * a fixed-resolution bitmap.
 */
export default function HeroSequence({ progressRef, active, className }: HeroSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>(new Array(FRAME_COUNT).fill(false));
  const lastDrawnRef = useRef(-1);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadFrame(i: number) {
      const img = new Image();
      img.src = frameSrc(i);
      try {
        await img.decode();
      } catch {
        return; // e.g. aborted on unmount — just skip it
      }
      if (cancelled) return;
      imagesRef.current[i] = img;
      loadedRef.current[i] = true;
      if (i === 0) setFirstFrameReady(true);
    }

    for (let i = 0; i < FRAME_COUNT; i++) loadFrame(i);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    function resize() {
      if (!container || !canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.max(1, Math.round(container.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(container.clientHeight * dpr));
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawnRef.current = -1; // force a redraw at the new resolution
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let rafId: number;

    function draw() {
      const progress = progressRef.current;
      let index = Math.round(progress * (FRAME_COUNT - 1));
      index = Math.min(FRAME_COUNT - 1, Math.max(0, index));

      while (index > 0 && !loadedRef.current[index]) index--;

      if (index !== lastDrawnRef.current && loadedRef.current[index] && ctx && canvas) {
        const img = imagesRef.current[index];
        const canvasAspect = canvas.width / canvas.height;

        let sx = 0;
        let sy = 0;
        let sw = FRAME_WIDTH;
        let sh = FRAME_HEIGHT;

        if (FRAME_ASPECT > canvasAspect) {
          sw = FRAME_HEIGHT * canvasAspect;
          sx = (FRAME_WIDTH - sw) / 2;
        } else {
          sh = FRAME_WIDTH / canvasAspect;
          sy = (FRAME_HEIGHT - sh) / 2;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
        lastDrawnRef.current = index;
      }

      if (active) rafId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [progressRef, active]);

  return (
    <div ref={containerRef} className={className}>
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-700 ease-out ${
          firstFrameReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
