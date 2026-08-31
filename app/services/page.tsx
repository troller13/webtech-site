import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import MarqueeBand from "@/components/MarqueeBand";
import ServicesSection from "@/components/sections/ServicesSection";
import { translations } from "@/lib/i18n/translations";

export const metadata: Metadata = {
  title: translations.ro.pageIntros.services.title,
  description:
    "Serviciile WebTech — dezvoltare software, AI, mobile, web design, transformare digitală, consultanță IT și managementul proiectelor.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro page="services" />
      <MarqueeBand />
      <ServicesSection />
    </>
  );
}
