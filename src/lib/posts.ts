/**
 * Client-safe post types and helpers (no server-only imports).
 *
 * These are shared by both the server fetchers in src/lib/cms.ts and the
 * client components that render posts (BlogCard, BlogSections). Keeping them
 * here means client bundles never pull in next/cache.
 */

/** Public base URL of the Payload CMS. Override with NEXT_PUBLIC_CMS_URL. */
export const CMS_URL = (
  process.env.NEXT_PUBLIC_CMS_URL || "https://cms.ativaitsolutions.com"
).replace(/\/$/, "");

/** Brand author shown when a post has no author set in the CMS. */
export const BRAND_AUTHOR = {
  name: "Ativa IT Solutions",
  role: "Editorial Team",
  avatar: null as string | null,
};

export type PostAuthor = { name: string; role: string; avatar: string | null };

/** What a blog card needs. */
export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  /** Absolute cover image URL, or null to use the branded gradient fallback. */
  image: string | null;
  date: string;
  author: PostAuthor;
};

/** What the blog detail page needs. */
export type PostDetail = PostCard & {
  /** Raw HTML body imported from WordPress (rendered as-is). */
  bodyHtml: string;
  /** Lexical rich-text JSON when a post is authored in Payload instead. */
  content: unknown | null;
  publishedDate: string;
  readTime: string;
};

/**
 * Deterministic on-brand cover gradient for posts with no coverImage.
 * Monochrome editorial base (near-black) with a subtle Ativa-green glow whose
 * angle/position vary by slug, so cards look distinct but stay in the palette.
 */
export function coverGradient(slug: string): string {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const angle = h % 360;
  const gx = 20 + (h % 60);
  const gy = 20 + ((h >> 3) % 60);
  return (
    `radial-gradient(120% 120% at ${gx}% ${gy}%, rgba(38,252,113,0.22) 0%, rgba(38,252,113,0) 45%),` +
    ` linear-gradient(${angle}deg, rgb(17,17,17) 0%, rgb(40,40,40) 55%, rgb(20,20,20) 100%)`
  );
}
