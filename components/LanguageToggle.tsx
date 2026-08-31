"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "ro" ? "Switch to English" : "Comută pe română"}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/30 px-3.5 py-2 text-sm font-semibold tracking-wide text-white transition-colors duration-300 hover:border-white ${className}`}
    >
      <span className={lang === "ro" ? "text-white" : "text-grey"}>RO</span>
      <span className="text-white/25">/</span>
      <span className={lang === "en" ? "text-white" : "text-grey"}>EN</span>
    </button>
  );
}
