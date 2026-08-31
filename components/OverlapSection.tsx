"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Wraps the section that immediately follows the pinned Hero so it visually
 * glides up and "seats" over the hero as the user keeps scrolling — the
 * cinematic section-to-section handoff.
 */
export default function OverlapSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      gsap.fromTo(
        el,
        { y: 120, borderTopLeftRadius: 40, borderTopRightRadius: 40, scale: 0.97 },
        {
          y: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative z-20 overflow-hidden bg-bg shadow-[0_-40px_80px_rgba(0,0,0,0.55)]">
      {children}
    </div>
  );
}
