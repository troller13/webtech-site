"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  blur?: boolean;
  start?: string;
  as?: keyof React.JSX.IntrinsicElements;
};

export default function Reveal({
  children,
  className,
  y = 60,
  delay = 0,
  duration = 1,
  blur = true,
  start = "top 85%",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Cast to `any`: with @react-three/fiber's global JSX.IntrinsicElements augmentation,
  // the enlarged union breaks TS's JSX resolution for a generic `React.ElementType` tag.
  const Tag = as as any; // eslint-disable-line @typescript-eslint/no-explicit-any

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      gsap.set(el, {
        opacity: 0,
        y,
        filter: blur ? "blur(10px)" : "blur(0px)",
      });

      gsap.to(el, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: ref, dependencies: [y, delay, duration, blur, start] }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
