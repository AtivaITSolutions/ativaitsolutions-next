/**
 * Industries we serve: shared, client-safe source for the /industries directory
 * and the /industries/[slug] (+ /[slug]/[child]) detail template.
 *
 * Each industry = one landing page, nested at most two levels:
 *   top-level            -> /industries/manufacturing
 *   sub-industry (child) -> /industries/manufacturing/automotive
 *
 * Mirrors the Payload `industries` collection (my-cms/src/collections/
 * Industries.ts). Server fetchers live in src/lib/industries-cms.ts; this file
 * holds only types + the content builder + bundled sample data, so client
 * components (motion) can import it without pulling in next/cache.
 *
 * Design goal: adding an industry is cheap. A raw entry only needs a title (and
 * optionally a parent). `makeIndustry` fills premium, industry-specific default
 * copy for every section, so an editor who fills just the Title gets a complete,
 * on-brand page.
 */
import { img } from "@/lib/framer";

export type IndustryItem = { title: string; desc: string };
export type IndustryStat = { value: string; label: string };
export type IndustryFaq = { q: string; a: string };

/** A fully-resolved industry, ready for the template. */
export type Industry = {
  /** URL path: "manufacturing" (top) or "manufacturing/automotive" (sub). */
  path: string;
  slug: string;
  title: string;
  /** Path of the parent industry, or null for a top-level industry. */
  parentPath: string | null;
  parentTitle: string | null;
  icon: string;
  summary: string;
  /** Hero background: a Framer image id or an absolute URL (CMS upload). */
  image: string;
  tagline: string;
  tags: string[];
  overview: { lead: string; body: string };
  challenges: IndustryItem[];
  capabilities: IndustryItem[];
  stats: IndustryStat[];
  faqs: IndustryFaq[];
  /** Resolved sub-industries (only populated for top-level industries). */
  children: Industry[];
};

/** Minimal input an editor (or the sample list) provides; the rest is templated. */
export type RawIndustry = {
  title: string;
  slug?: string;
  icon?: string;
  summary?: string;
  parentPath?: string | null;
  parentTitle?: string | null;
  image?: string | null;
  tagline?: string;
  overview?: { lead?: string | null; body?: string | null } | null;
  challenges?: IndustryItem[];
  capabilities?: IndustryItem[];
  stats?: IndustryStat[];
  faqs?: IndustryFaq[];
  tags?: string[];
};

export const slugify = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Resolve a hero value (Framer id or absolute URL) to a usable src. */
export function heroSrc(image: string): string {
  return /^https?:\/\//.test(image) ? image : img(image);
}

/** Themed default hero (Framer template images, swap for CMS uploads later). */
const DEFAULT_IMAGES = [
  "XEj6WJC1s3mykzYlH8FoqCPaLPM.png",
  "1X67AvdnMaRbDBUVpGRyc4RMs.png",
  "o3ogdcOwhS3QS4DBAuUscllMM.png",
  "98GChwEtUZ3pOGNJsdwJwQKNuW8.png",
  "CHD4COKGGGXZVxUghAEzhSocYMs.png",
  "14lgwWHAoRHK2tOs4a2CIsKgeA.png",
  "sTTRCREZPEQZUOIkX1Dp9DNe4c.png",
];

/** Stable pseudo-random image pick from a string key, so each industry keeps the same default. */
function defaultImage(key: string): string {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return DEFAULT_IMAGES[h % DEFAULT_IMAGES.length];
}

/* ----------------------------------------------------------- default copy */

function defaultTagline(name: string): string {
  return `Marketing and SEO built for the ${name} sector, so the right buyers find you first and choose you with confidence.`;
}

function defaultOverview(name: string): { lead: string; body: string } {
  return {
    lead: `The ${name} space moves fast, and the brands that win are the ones customers find, trust and remember.`,
    body: `We combine ${name}-specific research, search strategy and conversion-focused design to put your brand in front of the people who matter, turn attention into qualified leads, and give you clear reporting on what every rupee of marketing returns.`,
  };
}

function defaultChallenges(name: string): IndustryItem[] {
  return [
    { title: "Hard-to-reach buyers", desc: `Decision-makers in ${name} are specific and busy. Generic marketing gets ignored; we target the exact audiences that convert.` },
    { title: "Long buying cycles", desc: "We nurture prospects across the full journey with content and retargeting, so you stay top-of-mind until they are ready." },
    { title: "Trust and credibility", desc: `${name} buyers do their homework. We build the reviews, case studies and authority signals that win confidence.` },
    { title: "Proving ROI", desc: "Transparent tracking ties every lead and sale back to the channel that drove it, so budget always goes where it works." },
  ];
}

function defaultCapabilities(name: string): IndustryItem[] {
  return [
    { title: "Industry SEO", desc: `Rank for the terms ${name} buyers actually search, from high-intent keywords to long-tail questions.` },
    { title: "Paid Advertising", desc: "Google and social campaigns tuned to your margins and target audience for predictable, profitable lead flow." },
    { title: "Content & Thought Leadership", desc: `Authoritative content that positions you as the expert in ${name} and earns organic reach.` },
    { title: "Website & CRO", desc: "Fast, conversion-optimised pages that turn more of your traffic into enquiries and sales." },
    { title: "Social & Brand", desc: "Consistent, credible presence across the channels your customers trust and follow." },
    { title: "Analytics & Reporting", desc: "Clear monthly reporting on rankings, traffic, leads and revenue, with next steps every time." },
  ];
}

function defaultStats(): IndustryStat[] {
  return [
    { value: "3x", label: "Avg. increase in qualified leads" },
    { value: "90%", label: "Clients on page one for target terms" },
    { value: "4.8", label: "Average client rating" },
  ];
}

function defaultFaqs(name: string): IndustryFaq[] {
  return [
    { q: `Do you have experience in the ${name} industry?`, a: `Yes. We tailor strategy, keywords and messaging to the ${name} sector and its buyers, rather than applying a one-size-fits-all playbook.` },
    { q: "How soon will we see results?", a: "Paid channels can drive leads within weeks; SEO and content compound over 3 to 6 months into durable, lower-cost growth." },
    { q: "How do you measure success?", a: "We agree on the metrics that matter to you, usually qualified leads, cost per lead and revenue, and report on them transparently every month." },
    { q: "Can you work alongside our in-house team?", a: "Absolutely. We plug into your team as a specialist growth partner, or run the whole function end to end, whichever suits you." },
  ];
}

/** Build a complete, template-ready Industry from minimal raw input + overrides. */
export function makeIndustry(raw: RawIndustry): Industry {
  const { title } = raw;
  const slug = raw.slug || slugify(title);
  const parentPath = raw.parentPath ?? null;
  const path = parentPath ? `${parentPath}/${slug}` : slug;
  const image = raw.image || defaultImage(path);

  const overview = {
    lead: raw.overview?.lead?.trim() || defaultOverview(title).lead,
    body: raw.overview?.body?.trim() || defaultOverview(title).body,
  };

  return {
    path,
    slug,
    title,
    parentPath,
    parentTitle: raw.parentTitle ?? null,
    icon: raw.icon || "Buildings",
    summary: raw.summary?.trim() || `Specialist digital marketing and SEO for the ${title} industry.`,
    image,
    tagline: raw.tagline?.trim() || defaultTagline(title),
    tags: raw.tags?.length ? raw.tags : ["SEO", "Paid Media", "Content", "Conversion"],
    overview,
    challenges: raw.challenges?.length ? raw.challenges : defaultChallenges(title),
    capabilities: raw.capabilities?.length ? raw.capabilities : defaultCapabilities(title),
    stats: raw.stats?.length ? raw.stats : defaultStats(),
    faqs: raw.faqs?.length ? raw.faqs : defaultFaqs(title),
    children: [],
  };
}

/* ----------------------------------------------------------- helpers */

/** Only the top-level industries (no parent), in order. */
export function topLevel(industries: Industry[]): Industry[] {
  return industries.filter((i) => !i.parentPath);
}

/** Attach children to their parents (by parentPath === parent.path). Mutates copies. */
export function withChildren(industries: Industry[]): Industry[] {
  const byPath = new Map(industries.map((i) => [i.path, { ...i, children: [] as Industry[] }]));
  for (const i of byPath.values()) {
    if (i.parentPath && byPath.has(i.parentPath)) {
      byPath.get(i.parentPath)!.children.push(i);
    }
  }
  return [...byPath.values()];
}

/** Related industries for a detail page: siblings first, then other top-level. */
export function getRelatedIndustries(all: Industry[], current: Industry, count = 3): Industry[] {
  const rank = (o: Industry) => (o.parentPath && o.parentPath === current.parentPath ? 2 : 0) + (!o.parentPath ? 1 : 0);
  return all
    .filter((o) => o.path !== current.path && o.path !== current.parentPath)
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, count);
}

/* ----------------------------------------------------------- sample data
 * Bundled fallback so /industries works before the CMS `industries` collection
 * is populated. Mirrors my-cms/src/scripts/seed-industries.ts. Once the CMS
 * returns entries, these are ignored (see industries-cms.ts).
 */
type RawTop = { title: string; icon: string; summary: string; children?: { title: string; icon: string; summary: string }[] };

const RAW_SAMPLE: RawTop[] = [
  {
    title: "Information Technology", icon: "Cpu", summary: "SEO and growth for software, SaaS and IT service companies.",
    children: [
      { title: "SaaS & Software", icon: "Code", summary: "Demand generation and SEO for SaaS and software products." },
      { title: "IT Services & Consulting", icon: "Headset", summary: "Lead generation for MSPs, IT consultancies and system integrators." },
    ],
  },
  { title: "Industrial Automation", icon: "Robot", summary: "Digital marketing for automation, robotics and control systems." },
  { title: "Healthcare, Pharma & Wellness", icon: "Heartbeat", summary: "HIPAA-aware marketing for clinics, pharma and wellness brands." },
  { title: "Real Estate & Infrastructure", icon: "Buildings", summary: "Lead generation for developers, agents and infrastructure firms." },
  {
    title: "Manufacturing", icon: "Factory", summary: "B2B marketing for manufacturers, OEMs and industrial suppliers.",
    children: [
      { title: "Automotive", icon: "Car", summary: "Marketing for automotive manufacturers, parts and suppliers." },
      { title: "Electronics", icon: "Circuitry", summary: "Growth for electronics and component manufacturers." },
    ],
  },
  { title: "Food & Beverages", icon: "ForkKnife", summary: "Branding and SEO for food, beverage and hospitality brands." },
  { title: "Finance & Accounting", icon: "Bank", summary: "Compliant marketing for fintech, accounting and advisory firms." },
  { title: "Education", icon: "GraduationCap", summary: "Enrolment-driven marketing for schools, edtech and training." },
  { title: "Event Management", icon: "Confetti", summary: "Promotion and ticketing growth for events and venues." },
  {
    title: "E-Commerce", icon: "ShoppingCart", summary: "Revenue-focused SEO, PPC and CRO for online stores.",
    children: [
      { title: "D2C Brands", icon: "Storefront", summary: "Full-funnel growth for direct-to-consumer brands." },
      { title: "Marketplaces", icon: "Handbag", summary: "Visibility and sales for marketplace sellers." },
    ],
  },
];

function buildSample(): Industry[] {
  const out: Industry[] = [];
  for (const top of RAW_SAMPLE) {
    out.push(makeIndustry({ title: top.title, icon: top.icon, summary: top.summary }));
    for (const child of top.children ?? []) {
      out.push(
        makeIndustry({
          title: child.title,
          icon: child.icon,
          summary: child.summary,
          parentPath: slugify(top.title),
          parentTitle: top.title,
        }),
      );
    }
  }
  return out;
}

/** Resolved sample industries (fallback for the CMS), children attached. */
export const SAMPLE_INDUSTRIES: Industry[] = withChildren(buildSample());
