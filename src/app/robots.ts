import type { MetadataRoute } from "next";

// SITE_INDEXABLE is a build-time env (passed as a Docker build arg).
// Staging (new.ativaitsolutions.com) ships with it unset/false, so the whole
// site is blocked from crawlers. On the production launch, set it to "true"
// and rebuild. See LAUNCH.md.
const INDEXABLE = process.env.SITE_INDEXABLE === "true";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" } };
}
