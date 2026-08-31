"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
  y?: number;
  stagger?: number;
  start?: string;
};

export default function Stagger({
  children,
  className,
  itemSelector = ":scope > *",
  y = 48,
  stagger = 0.12,
  start = "top 85%",
}: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const items = el.querySelectorAll(itemSelector);
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y, filter: "blur(8px)" });

      gsap.to(items, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: ref, dependencies: [itemSelector, y, stagger, start] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
