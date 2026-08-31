"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const FloatingPolyhedra = dynamic(() => import("@/components/three/FloatingPolyhedra"), {
  ssr: false,
});

export default function CountersSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const counters = t.counters;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const numberEls = root.querySelectorAll<HTMLElement>("[data-counter-value]");

      numberEls.forEach((el) => {
        const raw = el.dataset.counterValue ?? "0";
        const match = raw.match(/[\d.]+/);
        const target = match ? parseFloat(match[0]) : 0;
        const suffix = raw.replace(/^[\d.]+/, "");
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        root.querySelectorAll("[data-counter-item]"),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: rootRef, dependencies: [counters] }
  );

  return (
    <section className="relative overflow-hidden bg-bg px-6 py-12 sm:px-10 lg:px-[72px]">
      <FloatingPolyhedra className="pointer-events-auto absolute left-1/2 top-1/2 hidden size-[420px] -translate-x-1/2 -translate-y-1/2 opacity-25 lg:block" />
      <div
        ref={rootRef}
        className="relative mx-auto grid max-w-6xl grid-cols-2 gap-y-10 lg:flex lg:items-center lg:justify-center lg:divide-x lg:divide-line lg:gap-y-0"
      >
        {counters.map((c) => (
          <div
            key={c.label}
            data-counter-item
            className="flex flex-col items-center gap-1.5 px-4 py-3 text-center lg:w-[240px] lg:px-8"
          >
            <p
              data-counter-value={c.value}
              className="font-display text-3xl uppercase text-white sm:text-4xl"
            >
              0
            </p>
            <p className="text-base text-grey sm:text-lg">{c.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
