import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { FounderPage } from "@/components/sections/inner/FounderPage";

export const metadata: Metadata = {
  title: "Founder - Ativa IT Solutions",
  description:
    "Meet Disha Thakkar, Founder & CEO of Ativa IT Solutions, and the team building digital experiences that move businesses forward.",
};

/** /founder - Founder & team page (Inner-Template). */
export default function Founder() {
  return (
    <Shell template="inner">
      <FounderPage />
    </Shell>
  );
}
