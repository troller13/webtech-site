import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import AboutSection from "@/components/sections/AboutSection";
import CountersSection from "@/components/sections/CountersSection";
import ITSolutionsSection from "@/components/sections/ITSolutionsSection";
import { translations } from "@/lib/i18n/translations";

export const metadata: Metadata = {
  title: translations.ro.pageIntros.about.title,
  description:
    "Povestea WebTech — de la trei ingineri în București la o echipă de 60+ oameni care livrează platforme software pentru clienți din fintech, retail, sănătate și logistică.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro page="about" />
      <AboutSection />
      <CountersSection />
      <ITSolutionsSection />
    </>
  );
}
