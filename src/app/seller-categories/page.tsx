import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { SellerCategoryDirectory } from "@/components/sections/inner/SellerCategoryDirectory";
import { Faq } from "@/components/sections/Faq";
import { TextTicker } from "@/components/sections/TextTicker";
import { getSellerCategories } from "@/lib/seller-categories-cms";

export const metadata: Metadata = {
  title: "Seller Category Marketplace Services - Ativa IT Solutions",
  description:
    "Specialist Amazon and Walmart marketplace management by product category, from jewelry and electronics to health, beauty and home. Find your category and grow with Ativa.",
};

const DIRECTORY_FAQS: [string, string][] = [
  ["Which marketplaces do you manage?", "We manage Amazon and Walmart end to end, from listing optimization and A+ content to PPC advertising, brand registry and reporting, all from one team."],
  ["Do you only work with these categories?", "These are the categories we specialise in, but we work with sellers across many more. Don't see yours? Contact us and we'll tailor a plan to your products."],
  ["What makes category-specific management different?", "Every category has its own buyers, keywords, compliance rules and seasonality. We tailor listings, ads and strategy to yours instead of applying a generic playbook."],
  ["How do we get started?", "Pick your category above to see how we help, then request a free account audit. We'll come back within one business day with a tailored plan."],
];

/** /seller-categories — directory of the marketplace categories Ativa serves. */
export default async function SellerCategoriesPage() {
  const categories = await getSellerCategories();
  return (
    <Shell template="inner">
      <SellerCategoryDirectory categories={categories} />
      <Faq items={DIRECTORY_FAQS} caption="Your questions, answered" title="Seller Category FAQs" />
      <TextTicker />
    </Shell>
  );
}
