import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { SellerCategoryDetail } from "@/components/sections/inner/SellerCategoryDetail";
import { TextTicker } from "@/components/sections/TextTicker";
import { getSellerCategories, getSellerCategory, getSellerCategorySlugs } from "@/lib/seller-categories-cms";
import { getRelatedCategories } from "@/lib/seller-categories";

/**
 * Blocking route: the slug is read at the top level so unknown slugs return a
 * real HTTP 404. Every category is prerendered by generateStaticParams.
 */
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getSellerCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getSellerCategory(slug);
  if (!cat) return { title: "Seller Category - Ativa IT Solutions" };
  return {
    title: `${cat.title} Marketplace Services | Amazon & Walmart - Ativa IT Solutions`,
    description: cat.heroIntro,
  };
}

/** /seller-categories/[slug] — single marketplace category landing page. */
export default async function SellerCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = await getSellerCategory(slug);
  if (!cat) notFound();
  const all = await getSellerCategories();
  return (
    <Shell template="inner">
      <SellerCategoryDetail cat={cat} related={getRelatedCategories(all, cat)} />
      <TextTicker />
    </Shell>
  );
}
