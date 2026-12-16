import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { Hero } from "@/components/sections/Hero";
import { AboutLegacy } from "@/components/sections/legacy/AboutLegacy";
import { Projects } from "@/components/sections/Projects";
import { OurProducts } from "@/components/sections/Products";
import { Testimonials } from "@/components/sections/Testimonials";
import { Partners } from "@/components/sections/Partners";
import { Showreel } from "@/components/sections/Showreel";
import { AwardsLegacy } from "@/components/sections/legacy/AwardsLegacy";
import { Process } from "@/components/sections/Process";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Home (previous version) - Ativa IT Solutions",
  robots: { index: false, follow: false },
};

/**
 * TEMPORARY comparison page: a frozen copy of the home page as it was BEFORE the
 * latest changes — showreel video, pricing section and the old "Our achivements"
 * block all still visible. The live "/" home is the final version. Delete this
 * folder and the sections/legacy/* snapshots once the comparison is no longer
 * needed.
 */
export default function HomeOnePage() {
  return (
    <Shell>
      <Hero />
      <AboutLegacy />
      <Projects />
      <OurProducts />
      <Testimonials />
      <Partners />
      <Showreel />
      <AwardsLegacy />
      <Process />
      <Pricing />
      <Faq />
      <Blog />
      <Contact />
    </Shell>
  );
}
