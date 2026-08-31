import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ChatWidget from "@/components/ChatWidget";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { translations } from "@/lib/i18n/translations";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const meta = translations.ro.meta;

export const metadata: Metadata = {
  title: {
    default: meta.titleDefault,
    template: meta.titleTemplate,
  },
  description: meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ro"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${sora.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-bg text-white antialiased">
        <LanguageProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
