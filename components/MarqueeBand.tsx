"use client";

import Marquee from "@/components/Marquee";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function MarqueeBand({ className = "" }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <div className={`border-y border-line bg-black py-6 sm:py-8 ${className}`}>
      <Marquee items={t.marquee} />
    </div>
  );
}
