"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import Button from "@/components/Button";
import { CircleButton } from "@/components/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function PortfolioSection({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const { eyebrow, heading, viewAll, viewCaseStudy, technologyLabel, prevLabel, nextLabel, items: allItems } =
    t.portfolio;
  const items = compact ? allItems.slice(0, 2) : allItems;
  const [index, setIndex] = useState(0);
  const item = items[Math.min(index, items.length - 1)];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <section className="bg-[radial-gradient(120%_120%_at_100%_0%,_#1e1e1e_0%,_#121212_70%)] px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <SectionHeading eyebrow={eyebrow} title={heading} />

      <div className="mx-auto mt-16 flex max-w-[1296px] flex-col items-center gap-16">
        <div className="flex w-full flex-col items-start gap-8 lg:flex-row lg:gap-6">
          <ParallaxImage
            key={item.slug}
            src={item.image}
            alt={item.title}
            className="h-[280px] w-full overflow-hidden rounded-2xl sm:h-[400px] lg:h-[450px] lg:w-[636px]"
            strength={14}
          />

          <div key={`${item.slug}-copy`} className="flex w-full flex-col items-start gap-10 lg:w-[636px] lg:gap-20 lg:pl-9">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Reveal y={16} duration={0.6}>
                  <p className="text-sm font-medium uppercase tracking-[0.08em] text-grey">
                    {item.category}
                  </p>
                </Reveal>
                <Reveal y={20} duration={0.7} delay={0.05}>
                  <h3 className="font-display text-2xl tracking-wide text-white">{item.title}</h3>
                </Reveal>
                <Reveal y={20} duration={0.7} delay={0.1}>
                  <p className="max-w-[410px] text-base leading-7 tracking-wide text-white">
                    {item.description}
                  </p>
                </Reveal>
              </div>

              <div className="flex flex-col gap-4">
                <Reveal y={16} delay={0.12}>
                  <p className="text-base font-medium tracking-wide text-grey">{technologyLabel}</p>
                </Reveal>
                <Reveal y={16} delay={0.16}>
                  <div className="flex flex-wrap gap-3">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-4 py-2 text-sm text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal y={16} delay={0.2}>
              <Button href={`/portfolio#${item.slug}`}>{viewCaseStudy}</Button>
            </Reveal>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <CircleButton ariaLabel={prevLabel} direction="left" onClick={prev} />
          <CircleButton ariaLabel={nextLabel} direction="right" onClick={next} />
        </div>
      </div>

      {compact && (
        <div className="mt-12 flex justify-center">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-lg text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            {viewAll}
          </Link>
        </div>
      )}
    </section>
  );
}
