import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ContactSection from "@/components/sections/ContactSection";
import { translations } from "@/lib/i18n/translations";

export const metadata: Metadata = {
  title: translations.ro.pageIntros.contact.title,
  description:
    "Ia legătura cu WebTech — trimite-ne un mesaj sau contactează direct unul dintre birourile noastre de dezvoltare.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro page="contact" />
      <ContactSection />
    </>
  );
}
