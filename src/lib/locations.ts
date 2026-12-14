/**
 * Location landing pages: shared, client-safe source for the /locations
 * directory and the /locations/[slug] detail template.
 *
 * Each location = one "service in a city" page (default service: Local SEO),
 * mirroring the Payload `locations` collection (my-cms/src/collections/
 * Locations.ts). Server fetchers live in src/lib/locations-cms.ts; this file
 * holds only types + the content builder + bundled sample data, so client
 * components (motion) can import it without pulling in next/cache.
 *
 * Design goal: adding a location is cheap. A raw entry only needs city, state
 * and stateCode — `makeLocation` fills premium, city-specific default copy for
 * every section. The CMS normaliser does the same, so an editor who fills just
 * City + State gets a complete, on-brand page.
 */
import { img } from "@/lib/framer";

export type LocationFact = { label: string; value: string };
export type LocationFeature = { title: string; desc: string };
export type LocationStat = { value: string; label: string };
export type LocationStep = { title: string; desc: string };
export type LocationFaq = { q: string; a: string };

/** A fully-resolved location, ready for the template. */
export type Location = {
  slug: string;
  service: string;
  /** Slug of the matching /services/[slug] page, for cross-linking. */
  serviceSlug: string;
  city: string;
  state: string;
  stateCode: string;
  title: string;
  /** Hero background: a Framer image id or an absolute URL (CMS upload). */
  image: string;
  tagline: string;
  tags: string[];
  facts: LocationFact[];
  overview: { lead: string; body: string };
  features: LocationFeature[];
  stats: LocationStat[];
  process: LocationStep[];
  areasServed: string[];
  faqs: LocationFaq[];
};

/** Minimal input an editor (or the sample list) provides; the rest is templated. */
export type RawLocation = {
  city: string;
  state: string;
  stateCode: string;
  service?: string;
  title?: string;
  slug?: string;
  image?: string | null;
  tagline?: string;
  overview?: { lead?: string | null; body?: string | null } | null;
  areasServed?: string[];
  features?: LocationFeature[];
  stats?: LocationStat[];
  faqs?: LocationFaq[];
  tags?: string[];
};

/** Service label -> the /services/[slug] it links to. */
export const SERVICE_SLUG: Record<string, string> = {
  "Local SEO": "local-seo",
  "National SEO": "national-seo",
  "eCommerce SEO": "ecommerce-seo",
  "Enterprise SEO": "enterprise-seo",
  "Pay Per Click (PPC)": "pay-per-click-ppc",
  "Social Media Marketing": "social-media-marketing",
  "Website Design & Development": "website-design-development",
};

/** Themed default hero per service (Framer template images, swap for CMS uploads later). */
const SERVICE_IMAGE: Record<string, string> = {
  "Local SEO": "XEj6WJC1s3mykzYlH8FoqCPaLPM.png",
  "National SEO": "1X67AvdnMaRbDBUVpGRyc4RMs.png",
  "eCommerce SEO": "o3ogdcOwhS3QS4DBAuUscllMM.png",
  "Enterprise SEO": "98GChwEtUZ3pOGNJsdwJwQKNuW8.png",
  "Pay Per Click (PPC)": "CHD4COKGGGXZVxUghAEzhSocYMs.png",
  "Social Media Marketing": "14lgwWHAoRHK2tOs4a2CIsKgeA.png",
  "Website Design & Development": "sTTRCREZPEQZUOIkX1Dp9DNe4c.png",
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

/**
 * Default URL slug for a location (the single `/locations/[slug]` segment).
 * Local SEO pages stay clean (`city-state`); every other service is namespaced
 * (`ppc-city-state`), so one city can host multiple service pages without slug
 * collisions and without ever restructuring the route. Keep in sync with the
 * CMS slug hook in my-cms/src/collections/Locations.ts.
 */
export function defaultLocationSlug(city: string, stateCode: string, service = "Local SEO"): string {
  const base = slugify(`${city}-${stateCode}`);
  return service === "Local SEO" ? base : `${slugify(service)}-${base}`;
}

/* ----------------------------------------------------------- default copy */

function defaultTagline(city: string): string {
  return `Be the first business ${city} customers find, and call, when they search for what you do.`;
}

function defaultOverview(city: string, state: string, service: string): { lead: string; body: string } {
  return {
    lead: `When someone in ${city} searches for what you offer, the Google Map Pack decides who gets the call.`,
    body: `Our ${service.toLowerCase()} campaigns for ${city}, ${state} optimise your Google Business Profile, build consistent local citations, earn genuine reviews and publish location-specific content, so you rank in Google Maps and local results and turn nearby searches into calls, visits and leads.`,
  };
}

function defaultFeatures(city: string): LocationFeature[] {
  return [
    { title: "Google Business Profile", desc: "Full profile optimisation, posts, photos and Q&A so you stand out in the Map Pack." },
    { title: "Local Citations", desc: `Consistent name, address and phone across the directories ${city} customers trust.` },
    { title: "Review Strategy", desc: "Systems to earn more 5-star reviews and respond to them professionally." },
    { title: `${city} Landing Pages`, desc: "Unique, optimised pages for every area you serve, built to rank and convert." },
    { title: "Local Link Building", desc: "Links from local news, partners and community sites that build real authority." },
    { title: "Call & Lead Tracking", desc: "See exactly how many calls and leads your local campaign brings in each month." },
  ];
}

function defaultStats(city: string): LocationStat[] {
  return [
    { value: "3x", label: "Avg. increase in local calls" },
    { value: "80%", label: `${city} clients in the Map Pack` },
    { value: "4.8", label: "Google rating" },
  ];
}

function defaultProcess(city: string): LocationStep[] {
  return [
    { title: "Local Audit", desc: `A full review of your Google Business Profile, citations, reviews and rankings across ${city}.` },
    { title: "Optimise & Fix", desc: "Profile, citations and on-site local signals cleaned up and optimised for your key areas." },
    { title: "Content & Reviews", desc: "Location pages, local content and a review engine that keep you climbing the Map Pack." },
    { title: "Grow & Report", desc: "Local links and ongoing optimisation, with a clear monthly report on calls, rankings and leads." },
  ];
}

function defaultFaqs(city: string, service: string): LocationFaq[] {
  return [
    { q: `How long does ${service.toLowerCase()} take to work in ${city}?`, a: "Most local campaigns show clear movement in the Map Pack within 6 to 12 weeks, with stronger gains compounding after that." },
    { q: `Do I need a physical address in ${city}?`, a: `No. Service-area businesses rank too — we set up your profile to show the ${city} areas you serve.` },
    { q: "How is this different from national SEO?", a: `Local SEO targets customers near ${city} and the Map Pack; national SEO targets broader keywords across the whole country.` },
    { q: `Which areas around ${city} do you cover?`, a: `We cover ${city} and the surrounding suburbs and towns. Tell us your target areas and we build pages and citations for each.` },
  ];
}

/** Build a complete, template-ready Location from minimal raw input + overrides. */
export function makeLocation(raw: RawLocation): Location {
  const service = raw.service || "Local SEO";
  const { city, state } = raw;
  const stateCode = (raw.stateCode || "").toUpperCase();
  const title = raw.title || `${service} Services in ${city}`;
  const slug = raw.slug || defaultLocationSlug(city, stateCode || state, service);
  const serviceSlug = SERVICE_SLUG[service] || "local-seo";
  const image = raw.image || SERVICE_IMAGE[service] || SERVICE_IMAGE["Local SEO"];

  const overview = {
    lead: raw.overview?.lead?.trim() || defaultOverview(city, state, service).lead,
    body: raw.overview?.body?.trim() || defaultOverview(city, state, service).body,
  };

  return {
    slug,
    service,
    serviceSlug,
    city,
    state,
    stateCode,
    title,
    image,
    tagline: raw.tagline?.trim() || defaultTagline(city),
    tags: raw.tags?.length ? raw.tags : ["Google Business Profile", "Map Pack", `${city} Rankings`],
    facts: [
      { label: "Service area", value: `${city}${stateCode ? `, ${stateCode}` : ""} & nearby` },
      { label: "Engagement", value: "Monthly retainer" },
      { label: "First results", value: "6 to 12 weeks" },
    ],
    overview,
    features: raw.features?.length ? raw.features : defaultFeatures(city),
    stats: raw.stats?.length ? raw.stats : defaultStats(city),
    process: defaultProcess(city),
    areasServed: raw.areasServed?.length ? raw.areasServed : [],
    faqs: raw.faqs?.length ? raw.faqs : defaultFaqs(city, service),
  };
}

/* ----------------------------------------------------------- grouping */

/** Distinct services present in a set of locations (alphabetical). Drives the
 * optional service filter on the directory once more than one service exists. */
export function getServices(locations: Location[]): string[] {
  return [...new Set(locations.map((l) => l.service))].sort((a, b) => a.localeCompare(b));
}

export type StateGroup = { state: string; stateCode: string; locations: Location[] };

/** Group locations by state (alphabetical), cities alphabetical within. */
export function groupByState(locations: Location[]): StateGroup[] {
  const map = new Map<string, StateGroup>();
  for (const loc of locations) {
    const key = loc.state;
    if (!map.has(key)) map.set(key, { state: loc.state, stateCode: loc.stateCode, locations: [] });
    map.get(key)!.locations.push(loc);
  }
  const groups = [...map.values()];
  groups.sort((a, b) => a.state.localeCompare(b.state));
  for (const g of groups) g.locations.sort((a, b) => a.city.localeCompare(b.city));
  return groups;
}

/**
 * Nearby locations for a detail page. Ranked so same-state + same-service come
 * first, then same-state, then same-service, then the rest — which keeps the
 * "Nearby" rail relevant once multiple services per city exist.
 */
export function getNearbyLocations(all: Location[], loc: Location, count = 3): Location[] {
  const rank = (o: Location) =>
    (o.state === loc.state ? 2 : 0) + (o.service === loc.service ? 1 : 0);
  return all
    .filter((o) => o.slug !== loc.slug)
    .sort((a, b) => rank(b) - rank(a))
    .slice(0, count);
}

/* ----------------------------------------------------------- sample data
 * Bundled fallback so /locations works before the CMS `locations` collection
 * is populated. Once the CMS returns entries, these are ignored (see
 * locations-cms.ts). Expand freely or replace from the CMS.
 */
const RAW_SAMPLE: RawLocation[] = [
  { city: "Los Angeles", state: "California", stateCode: "CA", areasServed: ["Downtown LA", "Santa Monica", "Pasadena", "Long Beach", "Burbank", "Glendale"] },
  { city: "San Francisco", state: "California", stateCode: "CA", areasServed: ["SoMa", "Mission District", "Financial District", "Oakland", "Berkeley"] },
  { city: "San Diego", state: "California", stateCode: "CA", areasServed: ["Gaslamp Quarter", "La Jolla", "Chula Vista", "Carlsbad", "Oceanside"] },
  { city: "San Jose", state: "California", stateCode: "CA", areasServed: ["Downtown San Jose", "Santa Clara", "Sunnyvale", "Milpitas", "Cupertino"] },
  { city: "Houston", state: "Texas", stateCode: "TX", areasServed: ["Downtown Houston", "The Heights", "Sugar Land", "Katy", "Pasadena"] },
  { city: "Dallas", state: "Texas", stateCode: "TX", areasServed: ["Downtown Dallas", "Uptown", "Plano", "Irving", "Arlington"] },
  { city: "Austin", state: "Texas", stateCode: "TX", areasServed: ["Downtown Austin", "South Congress", "Round Rock", "Cedar Park", "Pflugerville"] },
  { city: "Miami", state: "Florida", stateCode: "FL", areasServed: ["Downtown Miami", "Brickell", "Miami Beach", "Coral Gables", "Doral"] },
  { city: "Orlando", state: "Florida", stateCode: "FL", areasServed: ["Downtown Orlando", "Winter Park", "Lake Nona", "Kissimmee", "Sanford"] },
  { city: "Tampa", state: "Florida", stateCode: "FL", areasServed: ["Downtown Tampa", "Ybor City", "St. Petersburg", "Clearwater", "Brandon"] },
  { city: "New York", state: "New York", stateCode: "NY", areasServed: ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"] },
  { city: "Buffalo", state: "New York", stateCode: "NY", areasServed: ["Downtown Buffalo", "Amherst", "Cheektowaga", "Tonawanda", "Williamsville"] },
];

/** Resolved sample locations (fallback for the CMS). */
export const SAMPLE_LOCATIONS: Location[] = RAW_SAMPLE.map(makeLocation);
