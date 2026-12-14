/**
 * Payload CMS fetchers for Industry landing pages.
 *
 * Mirrors src/lib/locations-cms.ts: fetches the Payload `industries` collection,
 * normalises each entry through `makeIndustry` (so blank fields fall back to
 * premium, industry-specific defaults), attaches sub-industries to their
 * parents, and caches with tags the CMS afterChange hook revalidates
 * (`industries`, `industries:<slug>`).
 *
 * Resilience: if the CMS is unreachable OR the collection has no published
 * entries yet, every fetcher falls back to SAMPLE_INDUSTRIES so the site keeps
 * working. The moment an editor publishes real industries, they take over.
 *
 * Server-only (imports next/cache). Client components import types/helpers from
 * "@/lib/industries" instead.
 */
import { cacheLife, cacheTag } from "next/cache";
import { CMS_URL } from "@/lib/posts";
import {
  makeIndustry,
  withChildren,
  SAMPLE_INDUSTRIES,
  type Industry,
  type IndustryItem,
  type IndustryStat,
  type IndustryFaq,
} from "@/lib/industries";

type PayloadMedia = { url?: string | null } | string | null | undefined;

type PayloadIndustry = {
  slug: string;
  path?: string | null;
  title?: string | null;
  icon?: string | null;
  summary?: string | null;
  parent?: PayloadIndustry | string | number | null;
  heroImage?: PayloadMedia;
  tagline?: string | null;
  overview?: { lead?: string | null; body?: string | null } | null;
  challenges?: { title?: string | null; desc?: string | null }[] | null;
  capabilities?: { title?: string | null; desc?: string | null }[] | null;
  stats?: { value?: string | null; label?: string | null }[] | null;
  faqs?: { question?: string | null; answer?: string | null }[] | null;
};

type PayloadList<T> = { docs: T[]; totalDocs: number };

function mediaUrl(m: PayloadMedia): string | null {
  if (!m || typeof m === "string") return null;
  if (!m.url) return null;
  return m.url.startsWith("http") ? m.url : `${CMS_URL}${m.url}`;
}

/** Pull a parent's path + title when the relationship is populated (depth >= 1). */
function parentInfo(parent: PayloadIndustry["parent"]): { path: string | null; title: string | null } {
  if (!parent || typeof parent !== "object") return { path: null, title: null };
  const p = parent as PayloadIndustry;
  return { path: p.path || p.slug || null, title: p.title || null };
}

/** Normalise a Payload doc into a complete Industry (defaults fill the gaps). */
function toIndustry(d: PayloadIndustry): Industry {
  const challenges = (d.challenges ?? [])
    .filter((f) => f.title && f.desc)
    .map((f) => ({ title: f.title as string, desc: f.desc as string })) as IndustryItem[];
  const capabilities = (d.capabilities ?? [])
    .filter((f) => f.title && f.desc)
    .map((f) => ({ title: f.title as string, desc: f.desc as string })) as IndustryItem[];
  const stats = (d.stats ?? [])
    .filter((s) => s.value && s.label)
    .map((s) => ({ value: s.value as string, label: s.label as string })) as IndustryStat[];
  const faqs = (d.faqs ?? [])
    .filter((f) => f.question && f.answer)
    .map((f) => ({ q: f.question as string, a: f.answer as string })) as IndustryFaq[];

  const parent = parentInfo(d.parent);

  return makeIndustry({
    title: d.title || d.slug,
    slug: d.slug,
    icon: d.icon || undefined,
    summary: d.summary || undefined,
    parentPath: parent.path,
    parentTitle: parent.title,
    image: mediaUrl(d.heroImage),
    tagline: d.tagline || undefined,
    overview: d.overview || undefined,
    challenges,
    capabilities,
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

/** All industries (children attached), CMS-first with sample fallback. */
export async function getIndustries(): Promise<Industry[]> {
  "use cache";
  cacheTag("industries");
  cacheLife("hours");
  const data = await api<PayloadList<PayloadIndustry>>(
    `/api/industries?depth=1&sort=order&limit=1000`,
  );
  const docs = (data?.docs ?? []).filter((d) => d.slug && d.title);
  if (docs.length === 0) return SAMPLE_INDUSTRIES;
  return withChildren(docs.map(toIndustry));
}

/** One industry by full path (e.g. "manufacturing" or "manufacturing/automotive"). */
export async function getIndustry(path: string): Promise<Industry | null> {
  "use cache";
  cacheTag("industries", `industries:${path}`);
  cacheLife("hours");
  const all = await getIndustries();
  return all.find((i) => i.path === path) ?? null;
}

/** All paths for generateStaticParams, split by depth. */
export async function getIndustryPaths(): Promise<{ top: string[]; children: { parent: string; child: string }[] }> {
  "use cache";
  cacheTag("industries");
  cacheLife("hours");
  const all = await getIndustries();
  const top = all.filter((i) => !i.parentPath).map((i) => i.slug);
  const children = all
    .filter((i) => i.parentPath)
    .map((i) => ({ parent: i.parentPath!.split("/")[0], child: i.slug }));
  return { top, children };
}
