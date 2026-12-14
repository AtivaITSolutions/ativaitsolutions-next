/**
 * Seller Categories: shared, client-safe source for the /seller-categories
 * directory and the /seller-categories/[slug] detail template.
 *
 * Each category = one marketplace landing page (Amazon / Walmart managed
 * services). Mirrors the Payload `seller-categories` collection (my-cms/src/
 * collections/SellerCategories.ts). Server fetchers live in
 * src/lib/seller-categories-cms.ts; this file holds only types + the content
 * builder + bundled sample data, so client components (motion) can import it
 * without pulling in next/cache.
 *
 * Design goal: adding a category is cheap. A raw entry only needs a title (and
 * optionally an icon). `makeSellerCategory` fills premium, marketplace-specific
 * default copy for every section, so an editor who fills just the Title gets a
 * complete, on-brand page.
 */

export type ServiceBlock = { title: string; desc: string; bullets: string[] };
export type FeatureItem = { title: string; desc: string };
export type CategoryStat = { value: string; label: string };
export type CategoryFaq = { q: string; a: string };

/** A fully-resolved seller category, ready for the template. */
export type SellerCategory = {
  slug: string;
  title: string;
  icon: string;
  summary: string;
  kicker: string;
  heroHeading: string;
  heroIntro: string;
  stats: CategoryStat[];
  services: ServiceBlock[];
  whyChoose: FeatureItem[];
  process: FeatureItem[];
  subcategories: string[];
  keywords: string[];
  cta: { heading: string; body: string };
  faqs: CategoryFaq[];
};

/** Minimal input an editor (or the sample list) provides; the rest is templated. */
export type RawSellerCategory = {
  title: string;
  slug?: string;
  icon?: string;
  summary?: string;
  kicker?: string;
  heroHeading?: string;
  heroIntro?: string;
  stats?: CategoryStat[];
  services?: ServiceBlock[];
  whyChoose?: FeatureItem[];
  process?: FeatureItem[];
  subcategories?: string[];
  keywords?: string[];
  cta?: { heading?: string | null; body?: string | null } | null;
  faqs?: CategoryFaq[];
};

export const slugify = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ----------------------------------------------------------- default copy */

function defaultSummary(name: string): string {
  return `Full-service Amazon and Walmart management for ${name} brands: listings, PPC and growth.`;
}

function defaultHeroHeading(name: string): string {
  return `Grow Your ${name} Brand on Amazon & Walmart`;
}

function defaultHeroIntro(name: string): string {
  return `We help ${name} brands dominate marketplace search with conversion-ready listings, high-ROI advertising, and full account management, so the right buyers find you first and keep coming back.`;
}

function defaultStats(): CategoryStat[] {
  return [
    { value: "150+", label: "Brands served" },
    { value: "4.1x", label: "Avg. ROAS on ads" },
    { value: "94%", label: "Listing ranking improvement" },
    { value: "$4M+", label: "Marketplace GMV managed" },
  ];
}

function defaultServices(name: string): ServiceBlock[] {
  return [
    {
      title: "Listing Optimization",
      desc: `SEO-rich titles, bullet points and descriptions built around high-volume ${name} keywords, optimized for the Amazon A9 and Walmart search algorithms.`,
      bullets: ["Title Optimization", "Bullet Points", "Backend Keywords"],
    },
    {
      title: "Photography & A+ Content",
      desc: "High-converting lifestyle images, infographics and Amazon A+ / Walmart Enhanced Content that communicate value and lift add-to-cart rates.",
      bullets: ["Lifestyle Shots", "A+ Content", "Infographics"],
    },
    {
      title: "PPC Advertising",
      desc: "Sponsored Products, Sponsored Brands and Display ads managed by category experts, with constant bid and keyword optimization to lower ACoS.",
      bullets: ["Sponsored Ads", "ACoS Reduction", "Daily Optimization"],
    },
    {
      title: "Brand Registry & Protection",
      desc: "Amazon Brand Registry enrollment, trademark setup and proactive monitoring to protect your listings from hijackers and counterfeits.",
      bullets: ["Brand Registry", "IP Protection", "Hijacker Removal"],
    },
    {
      title: "Reviews & Trust Building",
      desc: "Amazon Vine enrollment, review automation and Q&A management to grow your review volume and protect your star rating.",
      bullets: ["Vine Program", "Review Automation", "Q&A Management"],
    },
    {
      title: "Full Account Management",
      desc: `A dedicated account manager running your ${name} marketplace presence end to end, with weekly reporting on sales, ROAS and rankings.`,
      bullets: ["Dedicated Manager", "Weekly Reports", "Growth Strategy"],
    },
  ];
}

function defaultWhyChoose(name: string): FeatureItem[] {
  return [
    { title: "Category Specialists", desc: `Deep expertise in the ${name} category, its buyers and its seasonal demand, not a generalist playbook.` },
    { title: "Data-Driven PPC", desc: "Every campaign is tuned to your margins and tracked to total ACoS, so ad spend always works harder." },
    { title: "Brand & IP Protection", desc: "Proactive monitoring for counterfeit listings, hijackers and unauthorized resellers that erode your brand." },
    { title: "Transparent Reporting", desc: "Sales, ROAS, rankings and review growth in one clear weekly dashboard, with a real human to explain it." },
  ];
}

function defaultProcess(name: string): FeatureItem[] {
  return [
    { title: "Free Account Audit", desc: `We review your ${name} listings, ads, competitor rankings and pricing to find where revenue is leaking.` },
    { title: "Strategy & Onboarding", desc: "We build a custom roadmap around your catalog size, niche and seasonal calendar." },
    { title: "Listing & Content Setup", desc: "Optimized listings, A+ content and imagery go live, typically within 10 to 14 business days." },
    { title: "PPC Launch & Optimize", desc: "Campaigns go live with daily monitoring and weekly refinement of bids, keywords and budgets." },
    { title: "Monthly Reviews & Growth", desc: "A performance report plus a monthly strategy call with your dedicated account manager." },
  ];
}

function defaultSubcategories(name: string): string[] {
  return [`${name} Essentials`, "Best Sellers", "New Arrivals", "Premium Range", "Gift Sets", "Bundles & Kits"];
}

function defaultKeywords(name: string): string[] {
  const n = name.toLowerCase();
  return [
    `best ${n}`,
    `${n} amazon`,
    `${n} walmart`,
    `${n} online`,
    `top rated ${n}`,
    `${n} deals`,
    `buy ${n}`,
    `${n} gift`,
  ];
}

function defaultCta(name: string): { heading: string; body: string } {
  return {
    heading: `Ready to Grow Your ${name} Brand?`,
    body: `Get a free marketplace audit showing exactly where competitors outrank you in ${name}, and the plan to fix it.`,
  };
}

function defaultFaqs(name: string): CategoryFaq[] {
  return [
    { q: `Do you have experience with ${name} on Amazon and Walmart?`, a: `Yes. We tailor listings, keywords and ad strategy to the ${name} category and its buyers, rather than applying a one-size-fits-all approach.` },
    { q: "How soon will we see results?", a: "Advertising can drive sales within weeks; organic ranking and reviews compound over the first 2 to 3 months into durable, lower-cost growth." },
    { q: "Do you manage both Amazon and Walmart?", a: "Yes. We run both marketplaces from one team, with a single strategy and one combined report so nothing falls between the cracks." },
    { q: "What does reporting look like?", a: "You get a clear weekly dashboard covering sales, ROAS, rankings and reviews, plus a monthly strategy call with your dedicated account manager." },
  ];
}

/** Build a complete, template-ready SellerCategory from minimal raw input + overrides. */
export function makeSellerCategory(raw: RawSellerCategory): SellerCategory {
  const { title } = raw;
  const slug = raw.slug || slugify(title);

  const cta = {
    heading: raw.cta?.heading?.trim() || defaultCta(title).heading,
    body: raw.cta?.body?.trim() || defaultCta(title).body,
  };

  return {
    slug,
    title,
    icon: raw.icon || "ShoppingBag",
    summary: raw.summary?.trim() || defaultSummary(title),
    kicker: raw.kicker?.trim() || `${title} Marketplace Experts`,
    heroHeading: raw.heroHeading?.trim() || defaultHeroHeading(title),
    heroIntro: raw.heroIntro?.trim() || defaultHeroIntro(title),
    stats: raw.stats?.length ? raw.stats : defaultStats(),
    services: raw.services?.length ? raw.services : defaultServices(title),
    whyChoose: raw.whyChoose?.length ? raw.whyChoose : defaultWhyChoose(title),
    process: raw.process?.length ? raw.process : defaultProcess(title),
    subcategories: raw.subcategories?.length ? raw.subcategories : defaultSubcategories(title),
    keywords: raw.keywords?.length ? raw.keywords : defaultKeywords(title),
    cta,
    faqs: raw.faqs?.length ? raw.faqs : defaultFaqs(title),
  };
}

/* ----------------------------------------------------------- sample data
 * Bundled fallback so /seller-categories works before the CMS
 * `seller-categories` collection is populated. Mirrors
 * my-cms/src/scripts/seed-seller-categories.ts (minimal fields only — the rich
 * Jewelry/Electronics copy lives in the CMS seed). Once the CMS returns
 * entries, these are ignored (see seller-categories-cms.ts).
 */
type RawSample = { title: string; icon: string; summary: string };

const RAW_SAMPLE: RawSample[] = [
  { title: "Jewelry & Accessories", icon: "Diamond", summary: "Amazon & Walmart growth for fine jewelry, fashion jewelry and accessory brands." },
  { title: "Electronics & Technology", icon: "DeviceMobile", summary: "Spec-precise listings, compliance and PPC for gadget and tech accessory brands." },
  { title: "Health & Wellness", icon: "Heartbeat", summary: "Compliant marketplace management for supplements, wellness and personal health brands." },
  { title: "Beauty & Personal Care", icon: "Sparkle", summary: "Full-funnel Amazon & Walmart growth for beauty, skincare and personal care brands." },
  { title: "Home & Furniture", icon: "HouseLine", summary: "Listings, imagery and PPC that sell home, decor and furniture products at scale." },
];

/** Resolved sample categories (fallback for the CMS). */
export const SAMPLE_SELLER_CATEGORIES: SellerCategory[] = RAW_SAMPLE.map((r) =>
  makeSellerCategory({ title: r.title, icon: r.icon, summary: r.summary }),
);

/** Related categories for a detail page: everything except the current one. */
export function getRelatedCategories(all: SellerCategory[], current: SellerCategory, count = 3): SellerCategory[] {
  return all.filter((c) => c.slug !== current.slug).slice(0, count);
}
