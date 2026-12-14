import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { PageHero } from "@/components/sections/inner/PageHero";
import { ProjectGrid } from "@/components/sections/inner/ProjectSections";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { title: "Projects - Ativa IT Solutions" };

/** Framer page "/project" (oXgEiD5xM), Inner-Template. */
export default function ProjectsPage() {
  return (
    <Shell template="inner">
      <PageHero title="Projects" />
      <ProjectGrid />
      <Faq />
    </Shell>
  );
}
