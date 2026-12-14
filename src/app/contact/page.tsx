import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { ContactHero } from "@/components/sections/inner/ContactHero";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { title: "Contact - Ativa IT Solutions" };

/** Framer page "/contact" (wilgTssBH), Main-Template. */
export default function ContactPage() {
  return (
    <Shell template="main">
      <ContactHero />
      <Faq />
    </Shell>
  );
}
