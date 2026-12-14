import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { LegalPage, PRIVACY } from "@/components/sections/inner/Legal";

export const metadata: Metadata = { title: "Privacy Policy - Ativa IT Solutions" };

/** Framer page "/privacy-policy" (Y_j79Ix9L), Inner-Template. */
export default function PrivacyPage() {
  return (
    <Shell template="inner">
      <LegalPage title="Our Privacy And Protection" heroPadX="xl:px-[254px]" blocks={PRIVACY} />
    </Shell>
  );
}
