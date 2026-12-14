import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { IndustryDetail } from "@/components/sections/inner/IndustryDetail";
import { TextTicker } from "@/components/sections/TextTicker";
import { getIndustries, getIndustry, getIndustryPaths } from "@/lib/industries-cms";
import { getRelatedIndustries } from "@/lib/industries";

/**
 * Blocking route: the slug pair is read at the top level so unknown paths return
 * a real HTTP 404. Every sub-industry is prerendered by generateStaticParams.
 */
export const instant = false;

export async function generateStaticParams() {
  const { children } = await getIndustryPaths();
  return children.map(({ parent, child }) => ({ slug: parent, child }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; child: string }> }): Promise<Metadata> {
  const { slug, child } = await params;
  const ind = await getIndustry(`${slug}/${child}`);
  if (!ind) return { title: "Industry - Ativa IT Solutions" };
  return { title: `${ind.title} Marketing - Ativa IT Solutions`, description: ind.tagline };
}

/** /industries/[slug]/[child] — single sub-industry landing page. */
export default async function SubIndustryPage({ params }: { params: Promise<{ slug: string; child: string }> }) {
  const { slug, child } = await params;
  const ind = await getIndustry(`${slug}/${child}`);
  if (!ind) notFound();
  const all = await getIndustries();
  return (
    <Shell template="inner">
      <IndustryDetail ind={ind} related={getRelatedIndustries(all, ind)} />
      <TextTicker />
    </Shell>
  );
}
