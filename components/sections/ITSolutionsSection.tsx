"use client";

import dynamic from "next/dynamic";
import SectionHeading from "@/components/SectionHeading";
import Stagger from "@/components/Stagger";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  SparklesIcon,
  ShieldIcon,
  PuzzleIcon,
  DollarIcon,
} from "@/components/icons/Icons";

const FloatingPolyhedra = dynamic(() => import("@/components/three/FloatingPolyhedra"), {
  ssr: false,
});

const iconMap = {
  sparkles: SparklesIcon,
  shield: ShieldIcon,
  puzzle: PuzzleIcon,
  dollar: DollarIcon,
};

export default function ITSolutionsSection() {
  const { t } = useLanguage();
  const { eyebrow, heading, items } = t.itSolutions;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-bg-soft to-bg px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <FloatingPolyhedra className="pointer-events-auto absolute right-0 top-0 hidden size-[280px] opacity-70 sm:block lg:right-8 lg:top-4" />
      <SectionHeading eyebrow={eyebrow} title={heading} />

      <Stagger
        className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        itemSelector=":scope > div"
      >
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <div
              key={item.title}
              className={`flex flex-col gap-9 rounded-xl bg-card p-6 transition-colors duration-300 hover:bg-white/[0.08] ${
                item.featured ? "border border-white" : "border border-transparent"
              }`}
            >
              <div className="flex size-20 items-center justify-center rounded-[30px] bg-white/5">
                <Icon className="size-[30px] text-white" />
              </div>
              <div className="flex flex-col gap-9">
                <h3 className="bg-gradient-to-br from-white to-white/40 bg-clip-text text-2xl font-semibold tracking-wide text-transparent">
                  {item.title}
                </h3>
                <div className="h-px w-[120px] bg-white/25" />
                <p className="text-lg leading-7 tracking-wide text-white">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </Stagger>
    </section>
  );
}
