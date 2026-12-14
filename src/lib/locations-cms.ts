/**
 * Payload CMS fetchers for Location landing pages.
 *
 * Mirrors src/lib/cms.ts (posts): fetches the Payload `locations` collection,
 * normalises each entry through `makeLocation` (so blank fields fall back to
 * premium city-specific defaults), and caches with tags the CMS afterChange
 * hook revalidates (`locations`, `locations:<slug>`).
 *
 * Resilience: if the CMS is unreachable OR the collection has no published
 * entries yet, every fetcher falls back to SAMPLE_LOCATIONS so the site keeps
 * working. The moment an editor publishes real locations, they take over.
 *
 * Server-only (imports next/cache). Client components import types/helpers
 * from "@/lib/locations" instead.
 */
import { cacheLife, cacheTag } from "next/cache";
import { CMS_URL } from "@/lib/posts";
import {
  makeLocation,
  SAMPLE_LOCATIONS,
  type Location,
  type LocationFeature,
  type LocationStat,
  type LocationFaq,
} from "@/lib/locations";

type PayloadMedia = { url?: string | null } | string | null | undefined;

type PayloadLocation = {
  slug: string;
  title?: string | null;
  service?: string | null;
  city: string;
  state: string;
  stateCode?: string | null;
  heroImage?: PayloadMedia;
  tagline?: string | null;
  overview?: { lead?: string | null; body?: string | null } | null;
  areasServed?: { name?: string | null }[] | null;
  features?: { title?: string | null; desc?: string | null }[] | null;
  stats?: { value?: string | null; label?: string | null }[] | null;
  faqs?: { question?: string | null; answer?: string | null }[] | null;
};

type PayloadList<T> = { docs: T[]; totalDocs: number };

function mediaUrl(m: PayloadMedia): string | null {
  if (!m || typeof m === "string") return null;
  if (!m.url) return null;
  return m.url.startsWith("http") ? m.url : `${CMS_URL}${m.url}`;
}

/** Normalise a Payload doc into a complete Location (defaults fill the gaps). */
function toLocation(d: PayloadLocation): Location {
  const features = (d.features ?? [])
    .filter((f) => f.title && f.desc)
    .map((f) => ({ title: f.title as string, desc: f.desc as string })) as LocationFeature[];
  const stats = (d.stats ?? [])
    .filter((s) => s.value && s.label)
    .map((s) => ({ value: s.value as string, label: s.label as string })) as LocationStat[];
  const faqs = (d.faqs ?? [])
    .filter((f) => f.question && f.answer)
    .map((f) => ({ q: f.question as string, a: f.answer as string })) as LocationFaq[];
  const areasServed = (d.areasServed ?? [])
    .map((a) => (a.name || "").trim())
    .filter(Boolean);

  return makeLocation({
    city: d.city,
    state: d.state,
    stateCode: d.stateCode || "",
    service: d.service || undefined,
    title: d.title || undefined,
    slug: d.slug,
    image: mediaUrl(d.heroImage),
    tagline: d.tagline || undefined,
    overview: d.overview || undefined,
    areasServed,
    features,
    stats,
    faqs,
  });
}

async function api<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${CMS_URL}${path}`, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** All locations, CMS-first with sample fallback. */
export async function getLocations(): Promise<Location[]> {
  "use cache";
  cacheTag("locations");
  cacheLife("hours");
  const data = await api<PayloadList<PayloadLocation>>(
    `/api/locations?depth=1&sort=order&limit=1000`,
  );
  const docs = (data?.docs ?? []).filter((d) => d.slug && d.city && d.state);
  if (docs.length === 0) return SAMPLE_LOCATIONS;
  return docs.map(toLocation);
}

/** One location by slug. Falls back to the sample set when the CMS is empty. */
export async function getLocation(slug: string): Promise<Location | null> {
  "use cache";
  cacheTag("locations", `locations:${slug}`);
  cacheLife("hours");
  const data = await api<PayloadList<PayloadLocation>>(
    `/api/locations?depth=1&limit=1&where[slug][equals]=${encodeURIComponent(slug)}`,
  );
  const doc = data?.docs?.[0];
  if (doc) return toLocation(doc);
  return SAMPLE_LOCATIONS.find((l) => l.slug === slug) ?? null;
}

/** All slugs for generateStaticParams (CMS + sample union). */
export async function getLocationSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("locations");
  cacheLife("hours");
  const data = await api<PayloadList<Pick<PayloadLocation, "slug">>>(
    `/api/locations?depth=0&limit=1000`,
  );
  const docs = (data?.docs ?? []).map((d) => d.slug).filter(Boolean);
  return docs.length > 0 ? docs : SAMPLE_LOCATIONS.map((l) => l.slug);
}
