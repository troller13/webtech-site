import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import MarqueeBand from "@/components/MarqueeBand";
import PortfolioSection from "@/components/sections/PortfolioSection";
import { translations } from "@/lib/i18n/translations";

export const metadata: Metadata = {
  title: translations.ro.pageIntros.portfolio.title,
  description:
    "Studii de caz din portofoliul WebTech — platforme de fintech, e-commerce, healthtech și logistică livrate pentru clienți din întreaga lume.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageIntro page="portfolio" />
      <MarqueeBand />
      <PortfolioSection />
    </>
  );
}
