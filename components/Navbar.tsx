"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import LanguageToggle from "@/components/LanguageToggle";
import MagneticWrap from "@/components/MagneticWrap";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { MenuIcon, CloseIcon } from "@/components/icons/Icons";
import { gsap } from "@/lib/gsap";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.company, href: "/about" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.portfolio, href: "/portfolio" },
    { label: t.nav.testimonials, href: "/testimonials" },
    { label: t.nav.contact, href: "/contact" },
  ];

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!menuRef.current) return;
    if (open) {
      gsap.fromTo(
        menuRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.5, ease: "power3.out" }
      );
      gsap.fromTo(
        menuRef.current.querySelectorAll("[data-menu-item]"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.15, ease: "power3.out" }
      );
    }
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-black/70 py-4 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-6 sm:py-9"
      }`}
    >
      <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-[72px]">
        <Logo />

        <div className="hidden items-center justify-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-2.5 py-2.5 text-lg uppercase tracking-wide transition-opacity duration-300 hover:opacity-100 ${
                  active ? "opacity-100" : "opacity-80"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-2.5 h-px bg-white transition-all duration-300 ${
                    active ? "right-2.5" : "right-[calc(100%-2.5px)]"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageToggle />
          <MagneticWrap>
            <Link
              href="/contact"
              className="inline-flex rounded-lg border border-white px-6 py-3 text-lg font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black"
            >
              {t.nav.cta}
            </Link>
          </MagneticWrap>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={open}
            className="flex size-11 items-center justify-center rounded-lg border border-white/30 text-white"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        ref={menuRef}
        className={`fixed inset-x-0 top-0 h-screen w-full bg-black/95 backdrop-blur-xl lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none clip-path-none"
        }`}
        style={{ clipPath: open ? undefined : "inset(0 0 100% 0)" }}
      >
        <div className="flex h-full flex-col justify-center gap-8 px-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-menu-item
              className="text-4xl uppercase tracking-wide text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            data-menu-item
            className="mt-4 inline-flex w-fit rounded-lg border border-white px-6 py-3 text-lg font-semibold text-white"
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
