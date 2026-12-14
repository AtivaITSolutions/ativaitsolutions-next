import type { Metadata } from "next";
import { Suspense } from "react";
import { Shell } from "@/components/sections/Shell";
import { PageHero } from "@/components/sections/inner/PageHero";
import { BlogGrid, Newsletter } from "@/components/sections/inner/BlogSections";
import { BlogPagination } from "@/components/sections/inner/BlogPagination";
import { getPosts } from "@/lib/cms";

export const metadata: Metadata = { title: "Blog - Ativa IT Solutions" };

const PER_PAGE = 12;

/** Framer page "/blog" (epXNBt61i), Inner-Template — driven by Payload posts, 12 per page. */
export default function BlogPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  return (
    <Shell template="inner">
      <PageHero title="Blogs" />
      <Suspense fallback={null}>
        <BlogList searchParams={searchParams} />
      </Suspense>
      <Newsletter />
    </Shell>
  );
}

async function BlogList({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const [{ page: pageParam }, posts] = await Promise.all([searchParams, getPosts()]);
  const totalPages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
  const parsed = Number.parseInt(pageParam ?? "1", 10);
  const page = Number.isNaN(parsed) ? 1 : Math.min(Math.max(parsed, 1), totalPages);
  const start = (page - 1) * PER_PAGE;
  const pagePosts = posts.slice(start, start + PER_PAGE);

  return <BlogGrid posts={pagePosts} footer={<BlogPagination page={page} totalPages={totalPages} />} />;
}
