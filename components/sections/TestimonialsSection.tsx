"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { CircleButton } from "@/components/Button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

const PAGE_SIZE = 2;

export default function TestimonialsSection({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const { eyebrow, heading, readAll, prevLabel, nextLabel, items: testimonials } = t.testimonials;
  const totalPages = Math.ceil(testimonials.length / PAGE_SIZE);
  const [page, setPage] = useState(0);
  const safePage = Math.min(page, totalPages - 1);

  const current = testimonials.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages);
  const next = () => setPage((p) => (p + 1) % totalPages);

  return (
    <section className="bg-[radial-gradient(120%_120%_at_50%_0%,_#1e1e1e_0%,_#121212_70%)] px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <SectionHeading eyebrow={eyebrow} title={heading} />

      <div className="mx-auto mt-16 flex max-w-[1296px] flex-col items-center gap-16">
        <div key={safePage} className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-6">
          {current.map((item) => (
            <div key={item.name} className="flex items-center gap-6 sm:gap-9">
              <div className="relative h-[160px] w-[144px] shrink-0 overflow-hidden rounded-xl sm:h-[200px] sm:w-[180px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 640px) 180px, 144px"
                  quality={90}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <p className="text-xl tracking-wide text-white sm:text-[22px]">{item.name}</p>
                  <p className="text-xs tracking-wide text-grey">{item.role}</p>
                </div>
                <p className="max-w-[373px] text-sm font-light leading-7 tracking-wide text-white">
                  {item.quote}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <CircleButton ariaLabel={prevLabel} direction="left" onClick={prev} />
          <CircleButton ariaLabel={nextLabel} direction="right" onClick={next} />
        </div>
      </div>

      {compact && (
        <div className="mt-12 flex justify-center">
          <Link
            href="/testimonials"
            className="group inline-flex items-center gap-2 text-lg text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            {readAll}
          </Link>
        </div>
      )}
    </section>
  );
}
