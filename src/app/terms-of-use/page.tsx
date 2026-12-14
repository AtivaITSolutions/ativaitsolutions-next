import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { LegalPage, TERMS } from "@/components/sections/inner/Legal";

export const metadata: Metadata = { title: "Terms of Use - Ativa IT Solutions" };

/** Framer page "/terms-of-use" (MgGvBWuhj), Inner-Template. */
export default function TermsPage() {
  return (
    <Shell template="inner">
      <LegalPage title="Our Terms And Conditions" heroPadX="xl:px-[280px]" blocks={TERMS} />
    </Shell>
  );
}
