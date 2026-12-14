import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { PageHero } from "@/components/sections/inner/PageHero";
import { ImageSection, StudioAbout, StudioProjects } from "@/components/sections/inner/StudioSections";
import { Awards } from "@/components/sections/Awards";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { title: "Studio - Ativa IT Solutions" };

/** Framer page "/about-us" (QXbhA8cAK), Inner-Template. */
export default function AboutPage() {
  return (
    <Shell template="inner">
      <PageHero title="Studio" />
      <StudioAbout />
      <ImageSection />
      <Awards />
      <StudioProjects />
      <Faq />
    </Shell>
  );
}
