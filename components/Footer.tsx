"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import Stagger from "@/components/Stagger";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-line bg-black px-6 py-16 sm:px-10 lg:px-[72px] lg:py-20">
      <div className="mb-10 lg:hidden">
        <Logo />
      </div>

      <Stagger
        className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6"
        itemSelector=":scope > div"
      >
        {t.footer.columns.map((col) => (
          <div key={col.title} className="flex flex-col gap-6">
            <p className="text-lg font-semibold text-white">{col.title}</p>
            <ul className="flex flex-col gap-4">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-base text-grey transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Stagger>

      <div className="mt-16 flex flex-col items-center gap-4 border-t border-line pt-8 text-center lg:mt-20">
        <p className="text-sm text-grey">{t.footer.copyright.replace("{year}", String(year))}</p>
      </div>
    </footer>
  );
}
