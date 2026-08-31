"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type MaskRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
};

/** Curtain-style kinetic reveal for big headings: the line rises up out of a clipped mask instead of a plain fade. */
export default function MaskReveal({ children, className = "", delay = 0, as = "div" }: MaskRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  // Cast to `any`: with @react-three/fiber's global JSX.IntrinsicElements augmentation,
  // the enlarged union breaks TS's JSX resolution for a generic `React.ElementType` tag.
  const Tag = as as any; // eslint-disable-line @typescript-eslint/no-explicit-any

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const inner = innerRef.current;
      if (!wrap || !inner) return;

      gsap.set(inner, { yPercent: 115, rotate: 3 });

      gsap.to(inner, {
        yPercent: 0,
        rotate: 0,
        duration: 1.1,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: wrap,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: wrapRef, dependencies: [delay] }
  );

  return (
    <Tag ref={wrapRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </Tag>
  );
}
