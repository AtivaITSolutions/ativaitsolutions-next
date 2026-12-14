import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/sections/Shell";
import { BlogDetail } from "@/components/sections/inner/BlogSections";
import { getPost, getPostSlugs } from "@/lib/cms";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post ? `${post.title} - Ativa IT Solutions` : "Blog - Ativa IT Solutions",
    description: post?.excerpt || undefined,
  };
}

/** Framer CMS detail page "/blog/:slug" (u806NZpm_), Inner-Template. */
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <Shell template="inner">
      <BlogDetail post={post} />
    </Shell>
  );
}
