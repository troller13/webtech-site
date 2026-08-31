"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { ArrowDownIcon } from "@/components/icons/Icons";
import HeroSequence from "@/components/HeroSequence";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [sequenceActive, setSequenceActive] = useState(true);
  const { t } = useLanguage();

  // Stops the frame-sequence render loop once the hero has scrolled out of
  // view, so it doesn't keep costing CPU time while the rest of the page is
  // in focus.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setSequenceActive(entry.isIntersecting), {
      rootMargin: "200px",
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 900px)",
          isMobile: "(max-width: 899px)",
        },
        (context) => {
          const { isMobile } = context.conditions as { isMobile: boolean };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: isMobile ? "+=60%" : "+=100%",
              scrub: 0.6,
              pin: true,
              pinSpacing: true,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
              },
            },
          });

          tl.to(bgRef.current, { scale: 1.25, y: -40, ease: "none" }, 0)
            .to(overlayRef.current, { opacity: 1, ease: "none" }, 0)
            .to(
              titleRef.current,
              { y: -110, opacity: 0, scale: 0.92, filter: "blur(8px)", ease: "none" },
              0
            )
            .to(subRef.current, { y: -60, opacity: 0, filter: "blur(6px)", ease: "none" }, 0.02)
            .to(scrollRef.current, { opacity: 0, y: 20, ease: "none" }, 0);
        }
      );

      // Entrance animation on load
      const entrance = gsap.timeline({ delay: 0.2 });
      entrance
        .fromTo(titleRef.current, { opacity: 0, y: 40, filter: "blur(14px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: "power3.out" })
        .fromTo(subRef.current, { opacity: 0, y: 24, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out" }, "-=0.7")
        .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.4");

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative h-[100svh] w-full overflow-hidden bg-black">
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 20%, rgba(60,60,200,0.35), transparent 60%)," +
            "radial-gradient(ellipse 55% 45% at 85% 15%, rgba(120,60,210,0.28), transparent 60%)," +
            "radial-gradient(ellipse 70% 60% at 50% 95%, rgba(30,80,200,0.32), transparent 65%)," +
            "#04050c",
        }}
      >
        <HeroSequence progressRef={scrollProgressRef} active={sequenceActive} className="absolute inset-0 h-full w-full" />
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black opacity-40"
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-6 text-center sm:gap-10">
        <div className="flex flex-col items-center gap-5 sm:gap-6">
          <h1
            ref={titleRef}
            className="font-display max-w-4xl text-4xl uppercase leading-[1.15] tracking-wide text-transparent [background-clip:text] [background-image:linear-gradient(135deg,#fff_15%,rgba(255,255,255,0)_115%)] sm:text-5xl lg:text-[48px] lg:leading-[72px]"
          >
            {t.hero.title}
          </h1>
          <p ref={subRef} className="max-w-md text-lg tracking-wide text-white/90 sm:text-2xl">
            {t.hero.subtitle}
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 sm:bottom-10"
      >
        <span className="text-sm uppercase tracking-[0.32em] text-white">{t.common.scroll}</span>
        <ArrowDownIcon className="size-6 animate-bounce text-white" />
      </div>
    </section>
  );
}
