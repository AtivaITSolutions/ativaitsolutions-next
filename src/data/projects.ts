/** Framer CMS collection "project single" (vrbg6OhHC), all fields. Image values are framerusercontent ids. */
export type Project = {
  title: string;
  slug: string;
  /** Portfolio category used by the /project filter tabs. */
  category: ProjectCategory;
  num: string;
  year: string;
  industry: string;
  scope: string;
  timeline: string;
  hero: string;
  cover: string;
  heading1: string;
  desc1: string;
  desc2: string;
  logo: string;
  image2: string;
  image3: string;
  heading2: string;
  desc3: string;
  desc4: string;
  image4: string;
  heading3: string;
  desc5: string;
  desc6: string;
};

/**
 * Portfolio categories, in display order. This is the single source of truth:
 * the /project filter tabs are built from it, so adding or removing a category
 * here (and tagging projects with it) is all that's needed to scale the page.
 */
export const PROJECT_CATEGORIES = ["Website", "E-Commerce", "Social Media", "SEO"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

const H1 = "Ideation & Conceptual";
const H2 = "Production & Execution";
const H3 = "Final Outcome";

/**
 * Per-category placeholder copy for the project detail page. Swap for real
 * case-study text in Payload later; the field shape stays the same.
 */
const COPY: Record<ProjectCategory, Omit<Project, "title" | "slug" | "category" | "num" | "year" | "industry" | "scope" | "timeline" | "hero" | "cover" | "logo" | "image2" | "image3" | "image4">> = {
  Website: {
    heading1: H1,
    desc1: "We set out to design a website that captures the brand's voice while giving visitors a fast, intuitive path from first impression to action.",
    desc2: "The vision was a site that feels premium yet effortless to use. We mapped the full user journey, defined a clear content hierarchy, and built a modular layout system so every page reads as part of one confident identity. Performance, accessibility, and responsive behaviour were treated as design requirements, not afterthoughts.",
    heading2: H2,
    desc3: "Production focused on a reusable component library and a type system that scales across every page and breakpoint.",
    desc4: "We paired a clean grid with purposeful motion to guide attention without slowing the experience. The build was optimised for Core Web Vitals, with structured content blocks the client can edit themselves, keeping the site easy to grow over time.",
    heading3: H3,
    desc5: "The launch delivered a measurably faster, clearer site that lifted engagement and made the brand feel current.",
    desc6: "Bounce rate dropped and time on page rose as visitors found what they needed quickly. The flexible block system means the team can ship new pages in hours instead of weeks.",
  },
  "E-Commerce": {
    heading1: H1,
    desc1: "We reimagined the store experience to turn browsing into buying, with a storefront built for speed, trust, and conversion.",
    desc2: "The goal was a shopping journey that removes friction at every step. We refined product discovery, streamlined the cart and checkout, and designed merchandising blocks that let the catalogue tell its own story. Mobile-first throughout, because that's where most of the revenue happens.",
    heading2: H2,
    desc3: "The build combined a conversion-focused product page with fast, filterable collections and a frictionless checkout.",
    desc4: "We integrated payments, reviews, and inventory cleanly, and tuned every interaction for speed. Upsell and cross-sell modules were designed to feel helpful rather than pushy, increasing average order value without hurting the experience.",
    heading3: H3,
    desc5: "The new store lifted conversion rate and average order value while cutting cart abandonment.",
    desc6: "A faster, clearer checkout and smarter product recommendations turned more visits into orders. The client now has a storefront that scales with campaigns and seasonal peaks.",
  },
  "Social Media": {
    heading1: H1,
    desc1: "We built a social presence with a distinct visual language and a content system designed to grow reach and community.",
    desc2: "The vision was a feed that's instantly recognisable and endlessly repeatable. We defined a template kit, tone of voice, and posting cadence, then built a content engine covering reels, carousels, and stories so the brand could show up consistently across platforms.",
    heading2: H2,
    desc3: "Execution centred on a template system that keeps every post on-brand while staying quick to produce.",
    desc4: "We paired bold visuals with hooks engineered for the first three seconds, and built a repeatable workflow from idea to publish. Formats were tailored per platform so the same story performs whether it's a reel, a carousel, or a story.",
    heading3: H3,
    desc5: "The campaign grew followers and engagement while building a recognisable, scroll-stopping identity.",
    desc6: "Consistent posting and sharper creative lifted reach and saves month over month. The brand now has a content system it can run without starting from scratch each week.",
  },
  SEO: {
    heading1: H1,
    desc1: "We ran a full SEO programme to grow qualified organic traffic and put the brand in front of buyers actively searching.",
    desc2: "The vision was sustainable growth from search, not quick tricks. We started with a technical audit, mapped keywords to intent, and built a content and link strategy around the terms that actually drive revenue. Everything was tied to measurable outcomes.",
    heading2: H2,
    desc3: "Execution covered technical fixes, on-page optimisation, and a content plan targeting high-intent search terms.",
    desc4: "We resolved crawl and indexation issues, improved site speed and structure, and optimised metadata and internal linking. A steady stream of helpful, well-structured content earned rankings and backlinks over the course of the engagement.",
    heading3: H3,
    desc5: "Organic traffic and keyword rankings climbed steadily, bringing in more qualified leads month over month.",
    desc6: "The site now ranks for the terms that matter to the business, with a durable foundation that keeps compounding. Dependence on paid acquisition dropped as organic took over.",
  },
};

/** Image id pools (currently Framer placeholders). Assigned cyclically per project. */
const COVERS = [
  "LemV5Bo4qhnK736PpkMWk6nC8hk.png", "88cuUdS2aSTaT0gyl9HAwkGj8uo.png", "BhatIV9tvtzlEZhDcOC1uXMQzMs.png",
  "6Nx0TwCD7mCaxfSK7GfhDvPQnU.png", "gGmu4TgCQHeT0nrUNQcZGAacpic.png", "gdtfincur4hfYxYmWdu7bVCsspM.png",
  "jM0GlpiQxnZynEXtkmJaKRwKHbY.png",
];
const HEROES = [
  "98GChwEtUZ3pOGNJsdwJwQKNuW8.png", "o3ogdcOwhS3QS4DBAuUscllMM.png", "XEj6WJC1s3mykzYlH8FoqCPaLPM.png",
  "14lgwWHAoRHK2tOs4a2CIsKgeA.png", "UQ95vnFnAdGrsTsd15L0zES55s.png", "ufju6f53VXskWbgUU9MRopeQnQI.png",
  "JC9g41FZfjg6A12akJOFx9s38.png",
];
const IMG2 = [
  "Z9AU7lEk6L4LomwUHTpAkTcNLFI.png", "rpFyzJIebAghfQDaxY2no4ii4.png", "joLIY2K4hfgVvbyLNpxxyXnvbqQ.png",
  "vkLYuFgIigyIHp9rOJ3RfCHSSQ.png", "RWRryl0txFbpGpMzQDLkaF9Rp0.png", "fzvZUt1tgwSo1VFea6ko8cT4u4Y.png",
  "1LStKvmaXtaKZP3wMi6TrDyCuS8.png",
];
const IMG3 = [
  "JpjvpmpjowpJvSYQEv67ZDX6RK8.png", "yBKAYE7et221fRhQJaTuk6AMHA.png", "9HeHnyHRB8AhGsDvu62XkUy5QA.png",
  "btHtIvR8wvDHFCW61I8HtLgiw.png", "bvvkxpY7wWRpApJr1GUlRSheKE.png", "08SRZexcqqFqiZxgVkO0jBurT0.png",
  "ZLffWBr5rd77eqk0RHvYyP8VU.png",
];
const IMG4 = [
  "PTFDIjTwDRaTe4NLgqO2LHbSk.png", "oFY6o37wb4L7X4XxXOFsTXN48U.png", "B7X4GpzY0eBvw7IAkMXBgXfGH4A.png",
  "mcXyxS18Nid1JM5Fu4MX0sFWOZA.png", "ZnBNmmhF3Kp41fXbPTEjwjJjU.png", "9PsCmSunyOB5A0oIUbXDXMoIY.png",
  "x2o6jQwpljmiaT1uXU3zRPprZNI.png",
];
const LOGOS = [
  "TlmPdeTWLPUWPVZhyq4BMlgFyU.svg", "scPhXXDTvOaaxM6hhD2w7UQyp0.svg", "9eTkpEbhzaD4y6DlVqftANjyQ.svg",
  "dSS7I4K5s70SHOGPcYzOvpJlveY.svg", "bzOsRxAZ7d7fFFyZF339cq5E.svg", "D6DMTo63TbiCfIKSJEyoqhcnE.svg",
  "oMJdB61jZVn2dwl5PJhZ2OypU14.svg",
];
const at = (pool: string[], i: number) => pool[i % pool.length];

/** The fields that make a project unique; everything else is filled by category + image pools. */
type Seed = {
  title: string;
  slug: string;
  category: ProjectCategory;
  year: string;
  industry: string;
  scope: string;
  timeline: string;
};

const seeds: Seed[] = [
  // --- Website ---
  { title: "Corporate Website Revamp", slug: "corporate-website-revamp", category: "Website", year: "2025", industry: "Professional Services", scope: "Website Design & Development", timeline: "Jan 6th - Feb 14th" },
  { title: "SaaS Marketing Site", slug: "saas-marketing-site", category: "Website", year: "2025", industry: "Technology / Software", scope: "Website Design & Development", timeline: "Mar 3rd - Apr 11th" },
  { title: "Startup Landing Page", slug: "startup-landing-page", category: "Website", year: "2024", industry: "Startup / Tech", scope: "Landing Page Design", timeline: "Nov 4th - Nov 22nd" },

  // --- E-Commerce ---
  { title: "Shopify Store Build", slug: "shopify-store-build", category: "E-Commerce", year: "2025", industry: "Retail / Consumer Goods", scope: "Shopify Store Design & Build", timeline: "Feb 10th - Mar 21st" },
  { title: "Fashion E-Commerce", slug: "fashion-ecommerce", category: "E-Commerce", year: "2024", industry: "Fashion / Apparel", scope: "E-Commerce UX & Development", timeline: "Jun 2nd - Jul 18th" },
  { title: "D2C Subscription Store", slug: "d2c-subscription-store", category: "E-Commerce", year: "2024", industry: "Health & Wellness", scope: "E-Commerce & Subscriptions", timeline: "Sep 1st - Oct 10th" },

  // --- Social Media ---
  { title: "Brand Social Campaign", slug: "brand-social-campaign", category: "Social Media", year: "2025", industry: "Lifestyle / Consumer", scope: "Social Media Strategy & Content", timeline: "Apr 7th - May 30th" },
  { title: "Instagram Growth System", slug: "instagram-growth-system", category: "Social Media", year: "2024", industry: "Food & Beverage", scope: "Social Media Management", timeline: "Aug 5th - Sep 27th" },
  { title: "Content & Reels Package", slug: "content-reels-package", category: "Social Media", year: "2024", industry: "Hospitality / Events", scope: "Content Production & Reels", timeline: "Oct 14th - Dec 6th" },

  // --- SEO ---
  { title: "Technical SEO Overhaul", slug: "technical-seo-overhaul", category: "SEO", year: "2025", industry: "B2B Services", scope: "Technical SEO Audit & Fixes", timeline: "Jan 20th - Mar 14th" },
  { title: "Local SEO Program", slug: "local-seo-program", category: "SEO", year: "2024", industry: "Healthcare / Clinics", scope: "Local SEO & Google Business", timeline: "May 12th - Jul 4th" },
  { title: "E-Commerce SEO Growth", slug: "ecommerce-seo-growth", category: "SEO", year: "2024", industry: "Retail / Consumer Goods", scope: "E-Commerce SEO & Content", timeline: "Jul 21st - Sep 19th" },
];

export const projects: Project[] = seeds.map((s, i) => ({
  ...s,
  num: `${String(i + 1).padStart(2, "0")}.`,
  cover: at(COVERS, i),
  hero: at(HEROES, i),
  image2: at(IMG2, i),
  image3: at(IMG3, i),
  image4: at(IMG4, i),
  logo: at(LOGOS, i),
  ...COPY[s.category],
}));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Projects in a category, in list order. Pass "All" (or nothing) for every project. */
export function getProjectsByCategory(category: ProjectCategory | "All" = "All") {
  return category === "All" ? projects : projects.filter((p) => p.category === category);
}
