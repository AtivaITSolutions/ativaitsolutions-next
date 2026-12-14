export type Product = {
  /** Product / brand name. */
  name: string;
  /** Showcase image path under /public (or a full URL). 16:9 works best. */
  image: string;
  /** Short category label shown as a pill, e.g. "Shopify App". */
  category: string;
  /** One-line headline. */
  tagline: string;
  /** 1-2 sentence description. */
  description: string;
  /** External product URL. */
  href: string;
  /** CTA button label. */
  cta: string;
  /** Accent colour used for the glow behind the image. */
  accent: string;
};

/**
 * Launched Ativa products shown in the "Our Products" home section.
 * Add a new object here to showcase another product; when there is more
 * than one the section automatically turns into a slider.
 *
 * To swap a product's visual in future, just change its `image` path.
 */
export const PRODUCTS: Product[] = [
  {
    name: "Prodiify",
    image: "/products/prodiify-promo.jpg",
    category: "Shopify App",
    tagline: "Your AI companion for Shopify success.",
    description:
      "Prodiify uses AI to generate SEO-optimized titles, descriptions, tags, and images for your Shopify products. Create A+ content in seconds, rank higher, and sell more.",
    href: "https://prodiify.com",
    cta: "Visit Prodiify",
    accent: "rgb(45, 190, 170)",
  },
];
