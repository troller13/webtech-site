"use client";

import { useRef, type RefObject } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Tracks how far an element has scrolled through the viewport as a 0..1 ref
 * (top-bottom to bottom-top), without pinning. Written to a ref rather than
 * React state so consumers (useFrame loops) can read it every frame with no
 * re-renders.
 */
export function useScrollProgress<T extends HTMLElement>(triggerRef: RefObject<T | null>) {
  const progressRef = useRef(0);

  useGSAP(() => {
    const el = triggerRef.current;
    if (!el) return;

    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });
  }, [triggerRef]);

  return progressRef;
}
