import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { ProjectDetail } from "@/components/sections/inner/ProjectSections";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} - Ativa IT Solutions` : "Project - Ativa IT Solutions" };
}

/** Framer CMS detail page "/project/:slug" (zqJeNWI7J), Inner-Template. */
export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Shell template="inner">
      <Suspense fallback={null}>
        <ProjectContent params={params} />
      </Suspense>
    </Shell>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return <ProjectDetail p={p} />;
}
