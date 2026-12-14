import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { IndustryDetail } from "@/components/sections/inner/IndustryDetail";
import { TextTicker } from "@/components/sections/TextTicker";
import { getIndustries, getIndustry, getIndustryPaths } from "@/lib/industries-cms";
import { getRelatedIndustries } from "@/lib/industries";

/**
 * Blocking route: the slug is read at the top level so unknown slugs return a
 * real HTTP 404. Every top-level industry is prerendered by generateStaticParams.
 */
export const instant = false;

export async function generateStaticParams() {
  const { top } = await getIndustryPaths();
  return top.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = await getIndustry(slug);
  if (!ind) return { title: "Industry - Ativa IT Solutions" };
  return { title: `${ind.title} Marketing - Ativa IT Solutions`, description: ind.tagline };
}

/** /industries/[slug] — single top-level industry landing page. */
export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = await getIndustry(slug);
  if (!ind) notFound();
  const all = await getIndustries();
  return (
    <Shell template="inner">
      <IndustryDetail ind={ind} related={getRelatedIndustries(all, ind)} />
      <TextTicker />
    </Shell>
  );
}
