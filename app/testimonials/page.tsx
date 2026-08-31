import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { translations } from "@/lib/i18n/translations";

export const metadata: Metadata = {
  title: translations.ro.pageIntros.testimonials.title,
  description:
    "Ce spun clienții despre WebTech — povești și testimoniale din fintech, healthtech și logistică.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro page="testimonials" />
      <TestimonialsSection />
    </>
  );
}
