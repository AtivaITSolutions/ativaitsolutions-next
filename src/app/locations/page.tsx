import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { LocationDirectory } from "@/components/sections/inner/LocationDirectory";
import { Faq } from "@/components/sections/Faq";
import { TextTicker } from "@/components/sections/TextTicker";
import { getLocations } from "@/lib/locations-cms";

export const metadata: Metadata = {
  title: "SEO Services by Location - Ativa IT Solutions",
  description:
    "Find trusted local SEO services in your city. Browse Ativa IT Solutions' location pages by state and city and rank in Google Maps near you.",
};

const DIRECTORY_FAQS: [string, string][] = [
  ["Which cities do you provide local SEO in?", "We publish a dedicated page for every city we serve, grouped by state above. Don't see your city? Contact us — we add new locations regularly."],
  ["Do you work with businesses outside these cities?", "Yes. These location pages cover our most-requested areas, but we work with businesses across the country. Reach out and we'll tailor a plan to your market."],
  ["How is local SEO priced?", "Local SEO is a monthly retainer based on how competitive your city and industry are. Tell us your location and goals for a transparent quote."],
  ["How soon will I rank in my city?", "Most local campaigns see clear Map Pack movement within 6 to 12 weeks, with results compounding from there."],
];

/** /locations — directory of location landing pages (CMS-driven, sample fallback). */
export default async function LocationsPage() {
  const locations = await getLocations();
  return (
    <Shell template="inner">
      <LocationDirectory locations={locations} />
      <Faq items={DIRECTORY_FAQS} caption="Your questions, answered" title="Local SEO FAQs" />
      <TextTicker />
    </Shell>
  );
}
