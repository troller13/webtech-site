"use client";

import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type PageIntroProps = {
  page: "about" | "services" | "portfolio" | "testimonials" | "contact";
};

export default function PageIntro({ page }: PageIntroProps) {
  const { t } = useLanguage();
  const intro = t.pageIntros[page];
  const description = "description" in intro ? intro.description : undefined;

  return (
    <section className="relative overflow-hidden bg-black px-6 pb-16 pt-36 sm:px-10 sm:pt-40 lg:px-[72px] lg:pb-20 lg:pt-48">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(60% 60% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center">
        <Reveal y={16} duration={0.6}>
          <p className="text-lg font-medium uppercase tracking-[0.1em] text-grey">{intro.eyebrow}</p>
        </Reveal>
        <MaskReveal delay={0.08} className="w-full">
          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl sm:leading-[1.15]">
            {intro.title}
          </h1>
        </MaskReveal>
        {description && (
          <Reveal y={20} delay={0.14}>
            <p className="max-w-xl text-lg text-white/80">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
