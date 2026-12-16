import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { PageHero } from "@/components/sections/inner/PageHero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { title: "Pricing - Ativa IT Solutions" };

/** Standalone pricing page. The Pricing section was moved here from the home page. */
export default function PricingPage() {
  return (
    <Shell template="inner">
      <PageHero title="Pricing" />
      <Pricing />
      <Process />
      <Faq />
    </Shell>
  );
}
