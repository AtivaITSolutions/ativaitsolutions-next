/**
 * Payload CMS server fetchers for the Ativa frontend.
 *
 * The theme was built against Framer's rigid "blog single" CMS shape, but the
 * real content lives in Payload (self-hosted, Postgres). This module fetches
 * from Payload's REST API and normalises each Post into the small, UI-friendly
 * shapes the blog components consume (`PostCard`, `PostDetail`, from posts.ts).
 *
 * cacheComponents is on (next.config.ts), so every fetch is wrapped in a
 * `'use cache'` function tagged so the CMS `afterChange` hook can revalidate it
 * through /api/revalidate. See src/app/api/revalidate/route.ts.
 *
 * Server-only: imports next/cache. Client components must import types and
 * coverGradient from "@/lib/posts" instead.
 */
import { cacheLife, cacheTag } from "next/cache";
import { BRAND_AUTHOR, CMS_URL, type PostAuthor, type PostCard, type PostDetail } from "@/lib/posts";

export { CMS_URL, BRAND_AUTHOR };
export type { PostAuthor, PostCard, PostDetail };

// ---- Payload REST shapes (only the fields we read) --------------------------

type PayloadMedia = { url?: string | null } | string | null | undefined;

type PayloadPost = {
  slug: string;
  title: string;
  excerpt?: string | null;
  coverImage?: PayloadMedia;
  content?: unknown | null;
  bodyHtml?: string | null;
  publishedAt?: string | null;
  author?: {
    name?: string | null;
    role?: string | null;
    avatar?: PayloadMedia;
  } | null;
};

type PayloadList<T> = { docs: T[]; totalDocs: number };

// ---- Helpers ----------------------------------------------------------------

/** Resolve a Payload upload field (populated object or id) to an absolute URL. */
function mediaUrl(m: PayloadMedia): string | null {
  if (!m || typeof m === "string") return null;
  if (!m.url) return null;
  return m.url.startsWith("http") ? m.url : `${CMS_URL}${m.url}`;
}

function formatDate(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/** Rough read-time from an HTML body (~200 wpm). */
function readTimeFrom(html?: string | null): string {
  if (!html) return "1 min read";
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function toAuthor(p: PayloadPost): PostAuthor {
  const a = p.author;
  if (a?.name) {
    return { name: a.name, role: a.role || "Editor", avatar: mediaUrl(a.avatar) };
  }
  return { ...BRAND_AUTHOR };
}

function toCard(p: PayloadPost): PostCard {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt?.trim() || "",
    image: mediaUrl(p.coverImage),
    date: formatDate(p.publishedAt),
    author: toAuthor(p),
  };
}

function toDetail(p: PayloadPost): PostDetail {
  return {
    ...toCard(p),
    bodyHtml: p.bodyHtml || "",
    content: p.content ?? null,
    publishedDate: formatDate(p.publishedAt),
    readTime: readTimeFrom(p.bodyHtml),
  };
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

// ---- Public fetchers --------------------------------------------------------

/** Newest posts first, normalised for cards. `limit` 0 = all. */
export async function getPosts(limit = 0): Promise<PostCard[]> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  const data = await api<PayloadList<PayloadPost>>(
    `/api/posts?depth=1&sort=-publishedAt&limit=${limit || 1000}`,
  );
  return (data?.docs ?? []).map(toCard);
}

/** One post by slug, normalised for the detail page. */
export async function getPost(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheTag("posts", `posts:${slug}`);
  cacheLife("hours");
  const data = await api<PayloadList<PayloadPost>>(
    `/api/posts?depth=1&limit=1&where[slug][equals]=${encodeURIComponent(slug)}`,
  );
  const doc = data?.docs?.[0];
  return doc ? toDetail(doc) : null;
}

/** All slugs for generateStaticParams. */
export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  const data = await api<PayloadList<Pick<PayloadPost, "slug">>>(
    `/api/posts?depth=0&limit=1000&sort=-publishedAt`,
  );
  return (data?.docs ?? []).map((d) => d.slug).filter(Boolean);
}
