import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { PageHero } from "@/components/sections/inner/PageHero";
import { ServicesList } from "@/components/sections/inner/ServiceCards";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { TextTicker } from "@/components/sections/TextTicker";

export const metadata: Metadata = { title: "Services - Ativa IT Solutions" };

/** Framer page "/services" (hNDFA_TST), Inner-Template. */
export default function ServicesPage() {
  return (
    <Shell template="inner">
      <PageHero title="Services" />
      <ServicesList />
      <Process />
      <Pricing />
      <Faq />
      <TextTicker />
    </Shell>
  );
}
