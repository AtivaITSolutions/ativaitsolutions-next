/**
 * Payload CMS fetchers for Seller Category landing pages.
 *
 * Mirrors src/lib/industries-cms.ts: fetches the Payload `seller-categories`
 * collection, normalises each entry through `makeSellerCategory` (so blank
 * fields fall back to premium, marketplace-specific defaults), and caches with
 * tags the CMS afterChange hook revalidates (`seller-categories`,
 * `seller-categories:<slug>`).
 *
 * Resilience: if the CMS is unreachable OR the collection has no published
 * entries yet, every fetcher falls back to SAMPLE_SELLER_CATEGORIES so the site
 * keeps working. The moment an editor publishes real categories, they take over.
 *
 * Server-only (imports next/cache). Client components import types/helpers from
 * "@/lib/seller-categories" instead.
 */
import { cacheLife, cacheTag } from "next/cache";
import { CMS_URL } from "@/lib/posts";
import {
  makeSellerCategory,
  SAMPLE_SELLER_CATEGORIES,
  type SellerCategory,
  type ServiceBlock,
  type FeatureItem,
  type CategoryStat,
  type CategoryFaq,
} from "@/lib/seller-categories";

type PayloadSellerCategory = {
  slug: string;
  title?: string | null;
  icon?: string | null;
  summary?: string | null;
  kicker?: string | null;
  heroHeading?: string | null;
  heroIntro?: string | null;
  stats?: { value?: string | null; label?: string | null }[] | null;
  services?: { title?: string | null; desc?: string | null; bullets?: { label?: string | null }[] | null }[] | null;
  whyChoose?: { title?: string | null; desc?: string | null }[] | null;
  process?: { title?: string | null; desc?: string | null }[] | null;
  subcategories?: { name?: string | null }[] | null;
  keywords?: { term?: string | null }[] | null;
  cta?: { heading?: string | null; body?: string | null } | null;
  faqs?: { question?: string | null; answer?: string | null }[] | null;
};

type PayloadList<T> = { docs: T[]; totalDocs: number };

/** Normalise a Payload doc into a complete SellerCategory (defaults fill the gaps). */
function toCategory(d: PayloadSellerCategory): SellerCategory {
  const stats = (d.stats ?? [])
    .filter((s) => s.value && s.label)
    .map((s) => ({ value: s.value as string, label: s.label as string })) as CategoryStat[];
  const services = (d.services ?? [])
    .filter((s) => s.title && s.desc)
    .map((s) => ({
      title: s.title as string,
      desc: s.desc as string,
      bullets: (s.bullets ?? []).map((b) => b.label).filter((b): b is string => !!b),
    })) as ServiceBlock[];
  const whyChoose = (d.whyChoose ?? [])
    .filter((f) => f.title && f.desc)
    .map((f) => ({ title: f.title as string, desc: f.desc as string })) as FeatureItem[];
  const process = (d.process ?? [])
    .filter((f) => f.title && f.desc)
    .map((f) => ({ title: f.title as string, desc: f.desc as string })) as FeatureItem[];
  const subcategories = (d.subcategories ?? []).map((s) => s.name).filter((s): s is string => !!s);
  const keywords = (d.keywords ?? []).map((k) => k.term).filter((k): k is string => !!k);
  const faqs = (d.faqs ?? [])
    .filter((f) => f.question && f.answer)
    .map((f) => ({ q: f.question as string, a: f.answer as string })) as CategoryFaq[];

  return makeSellerCategory({
    title: d.title || d.slug,
    slug: d.slug,
    icon: d.icon || undefined,
    summary: d.summary || undefined,
    kicker: d.kicker || undefined,
    heroHeading: d.heroHeading || undefined,
    heroIntro: d.heroIntro || undefined,
    stats,
    services,
    whyChoose,
    process,
    subcategories,
    keywords,
    cta: d.cta || undefined,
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

/** All seller categories, CMS-first with sample fallback. */
export async function getSellerCategories(): Promise<SellerCategory[]> {
  "use cache";
  cacheTag("seller-categories");
  cacheLife("hours");
  const data = await api<PayloadList<PayloadSellerCategory>>(
    `/api/seller-categories?depth=1&sort=order&limit=1000`,
  );
  const docs = (data?.docs ?? []).filter((d) => d.slug && d.title);
  if (docs.length === 0) return SAMPLE_SELLER_CATEGORIES;
  return docs.map(toCategory);
}

/** One seller category by slug. */
export async function getSellerCategory(slug: string): Promise<SellerCategory | null> {
  "use cache";
  cacheTag("seller-categories", `seller-categories:${slug}`);
  cacheLife("hours");
  const all = await getSellerCategories();
  return all.find((c) => c.slug === slug) ?? null;
}

/** All slugs for generateStaticParams. */
export async function getSellerCategorySlugs(): Promise<string[]> {
  "use cache";
  cacheTag("seller-categories");
  cacheLife("hours");
  const all = await getSellerCategories();
  return all.map((c) => c.slug);
}
