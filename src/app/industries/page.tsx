import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { IndustryDirectory } from "@/components/sections/inner/IndustryDirectory";
import { Faq } from "@/components/sections/Faq";
import { TextTicker } from "@/components/sections/TextTicker";
import { getIndustries } from "@/lib/industries-cms";

export const metadata: Metadata = {
  title: "Industries We Serve - Ativa IT Solutions",
  description:
    "Specialist SEO and digital marketing for every industry we serve, from software and manufacturing to healthcare, finance and e-commerce. Find your sector and grow with Ativa.",
};

const DIRECTORY_FAQS: [string, string][] = [
  ["Do you only work with these industries?", "These are the sectors we specialise in, but we work with ambitious brands across many more. Don't see yours? Contact us and we'll tailor a plan to your market."],
  ["What makes industry-specific marketing different?", "Every industry has its own buyers, language, buying cycle and competition. We tailor strategy, keywords and messaging to yours instead of applying a generic playbook."],
  ["Can you handle a niche sub-industry?", "Yes. Many industries have dedicated sub-industry pages, and we build custom strategies for specialist niches within any sector."],
  ["How do we get started?", "Pick your industry above to see how we help, then request a free quote. We'll come back within one business day with a tailored plan."],
];

/** /industries — directory of the industries Ativa serves (CMS-driven, sample fallback). */
export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <Shell template="inner">
      <IndustryDirectory industries={industries} />
      <Faq items={DIRECTORY_FAQS} caption="Your questions, answered" title="Industry FAQs" />
      <TextTicker />
    </Shell>
  );
}
