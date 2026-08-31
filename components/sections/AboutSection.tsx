"use client";

import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function AboutSection() {
  const { t } = useLanguage();
  const about = t.about;

  return (
    <section className="bg-gradient-to-b from-black to-bg-soft px-6 py-20 sm:px-10 lg:px-[72px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[737px] flex-col items-center gap-4 text-center">
        <Reveal y={20} duration={0.7}>
          <p className="text-lg font-medium text-grey">{about.eyebrow}</p>
        </Reveal>
        <Reveal y={36} delay={0.08}>
          <h2 className="font-display text-3xl leading-tight text-white sm:text-4xl sm:leading-[1.35]">
            {about.heading}
          </h2>
        </Reveal>
      </div>

      <div className="mt-16 flex flex-col items-start gap-6 lg:mt-16 lg:flex-row lg:gap-6">
        <ParallaxImage
          src="/images/about-team.jpg"
          alt={about.imageAlt}
          className="h-[320px] w-full overflow-hidden rounded-2xl sm:h-[420px] lg:h-[470px] lg:w-[636px]"
        />

        <div className="flex w-full flex-col items-start gap-10 lg:w-[636px] lg:gap-12 lg:pl-6">
          <div className="flex flex-col gap-8 lg:gap-9">
            <Reveal y={30}>
              <p className="max-w-[526px] text-2xl leading-tight text-white tracking-wide sm:text-[28px] sm:leading-[48px]">
                {about.subheading}
              </p>
            </Reveal>
            <div className="flex flex-col gap-6">
              <Reveal y={24} delay={0.05}>
                <p className="max-w-[416px] text-lg leading-[30px] text-white sm:text-xl">
                  {about.paragraph1}
                </p>
              </Reveal>
              <Reveal y={24} delay={0.1}>
                <p className="max-w-[416px] text-lg leading-[30px] text-white sm:text-xl">
                  {about.paragraph2}
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal y={20} delay={0.15}>
            <Button href="/about">{about.cta}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
