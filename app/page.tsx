import Hero from "@/components/sections/Hero";
import OverlapSection from "@/components/OverlapSection";
import MarqueeBand from "@/components/MarqueeBand";
import AboutSection from "@/components/sections/AboutSection";
import CountersSection from "@/components/sections/CountersSection";
import ITSolutionsSection from "@/components/sections/ITSolutionsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <OverlapSection>
        <AboutSection />
        <MarqueeBand />
        <CountersSection />
        <ITSolutionsSection />
        <ServicesSection compact />
        <PortfolioSection compact />
        <MarqueeBand />
        <TestimonialsSection compact />
        <ContactSection />
      </OverlapSection>
    </>
  );
}
