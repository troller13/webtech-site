"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons/Icons";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type ServicesSectionProps = {
  compact?: boolean;
};

export default function ServicesSection({ compact = false }: ServicesSectionProps) {
  const { t } = useLanguage();
  const { eyebrow, heading, viewAll, items: allServices } = t.services;
  const items = compact ? allServices.slice(0, 4) : allServices;
  const [openIndex, setOpenIndex] = useState<number>(1);

  return (
    <section className="bg-[radial-gradient(120%_120%_at_0%_0%,_#1e1e1e_0%,_#121212_70%)] px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <SectionHeading eyebrow={eyebrow} title={heading} />

      <div className="mx-auto mt-16 flex max-w-[1296px] flex-col">
        {items.map((service, i) => {
          const isOpen = openIndex === i;
          return (
            <Reveal
              key={service.index}
              y={24}
              delay={i * 0.04}
              start="top 115%"
              className="border-t border-line last:border-b"
            >
              <div className="flex flex-col">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenIndex(isOpen ? -1 : i);
                    }
                  }}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                >
                  <div className="flex items-center gap-6 sm:gap-20">
                    <span className="font-display w-9 shrink-0 text-2xl text-white sm:text-[28px]">
                      {service.index}
                    </span>
                    <span
                      className={`font-display text-xl tracking-wide sm:text-[28px] ${
                        isOpen
                          ? "bg-gradient-to-r from-white to-white/0 bg-clip-text text-transparent"
                          : "text-grey"
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`flex size-[50px] shrink-0 items-center justify-center rounded-full border border-grey text-white transition-transform duration-300 ${
                      isOpen ? "rotate-45 border-white" : ""
                    }`}
                  >
                    <ArrowRightIcon className="size-[30px]" />
                  </span>
                </div>

                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <div className="flex flex-col gap-6 pb-8 pl-0 sm:pl-[60px]">
                      {service.description && (
                        <p className="max-w-[812px] border-l border-grey pl-4 text-lg leading-7 tracking-wide text-grey">
                          {service.description}
                        </p>
                      )}
                      {service.tech && (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                          {service.tech.map((tech) => (
                            <div
                              key={tech.title}
                              className="relative flex h-[140px] items-center justify-center overflow-hidden rounded-lg sm:h-[200px]"
                            >
                              <Image
                                src={tech.image}
                                alt={tech.title}
                                fill
                                sizes="(min-width: 640px) 298px, 45vw"
                                quality={90}
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-black/60" />
                              <p className="relative px-4 text-center text-lg font-medium tracking-wide text-white">
                                {tech.title}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      {compact && (
        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-lg text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            {viewAll}
          </Link>
        </div>
      )}
    </section>
  );
}
