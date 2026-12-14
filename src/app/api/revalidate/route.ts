import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Called by the Payload CMS `afterChange` hook (see my-cms
 * src/hooks/revalidateFrontends.ts) whenever content changes, so cached pages
 * update immediately instead of waiting for the cacheLife window.
 *
 * Body: { collection: string, slug?: string }
 * Header: x-revalidate-secret must match REVALIDATE_SECRET.
 */
export async function POST(req: Request) {
  const secret = req.headers.get("x-revalidate-secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ revalidated: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { collection?: string; slug?: string } = {};
  try {
    body = await req.json();
  } catch {
    // empty body is fine
  }

  const tags = new Set<string>();
  if (body.collection) {
    tags.add(body.collection); // e.g. "posts"
    if (body.slug) tags.add(`${body.collection}:${body.slug}`);
  }
  if (tags.size === 0) tags.add("posts");

  // Next 16: the second arg is a cacheLife profile; "max" purges on demand.
  for (const tag of tags) revalidateTag(tag, "max");

  return NextResponse.json({ revalidated: true, tags: [...tags] });
}
