import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { ServiceDetail } from "@/components/sections/inner/ServiceDetail";
import { TextTicker } from "@/components/sections/TextTicker";
import { getRelatedServices, getService, services } from "@/data/services";

/**
 * Blocking route: params are read at the top level so unknown slugs return a
 * real HTTP 404 (inside <Suspense> notFound() streams with status 200).
 * Every valid slug is prerendered by generateStaticParams, so this costs nothing.
 */
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return { title: "Service - Ativa IT Solutions" };
  return { title: `${s.title} - Ativa IT Solutions`, description: s.desc };
}

/** Single service detail page "/services/:slug", Inner-Template. */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return (
    <Shell template="inner">
      <ServiceDetail s={s} others={getRelatedServices(s)} />
      <TextTicker />
    </Shell>
  );
}
