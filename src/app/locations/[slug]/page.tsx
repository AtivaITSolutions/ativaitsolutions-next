import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { LocationDetail } from "@/components/sections/inner/LocationDetail";
import { TextTicker } from "@/components/sections/TextTicker";
import { getLocation, getLocations, getLocationSlugs } from "@/lib/locations-cms";
import { getNearbyLocations } from "@/lib/locations";

/**
 * Blocking route: the slug is read at the top level so unknown slugs return a
 * real HTTP 404. Every valid slug is prerendered by generateStaticParams.
 */
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getLocationSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = await getLocation(slug);
  if (!l) return { title: "Location - Ativa IT Solutions" };
  return {
    title: `${l.title} - Ativa IT Solutions`,
    description: `${l.service} services in ${l.city}, ${l.state}. ${l.tagline}`,
  };
}

/** /locations/[slug] — single location landing page. */
export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = await getLocation(slug);
  if (!l) notFound();
  const all = await getLocations();
  return (
    <Shell template="inner">
      <LocationDetail l={l} nearby={getNearbyLocations(all, l)} />
      <TextTicker />
    </Shell>
  );
}
