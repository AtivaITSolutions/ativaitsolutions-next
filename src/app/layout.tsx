import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://new.ativaitsolutions.com";
const INDEXABLE = process.env.SITE_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ativa IT Solutions | Digital Growth Agency",
  description:
    "Ativa IT Solutions is a digital growth agency offering SEO, PPC, social media marketing, website and app development, and Amazon, Walmart and Shopify marketplace services.",
  icons: { icon: "/ativa-favicon.png" },
  // Staging stays out of search until SITE_INDEXABLE=true on the prod launch.
  robots: INDEXABLE ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Clash Display (Fontshare) + Inter (Google Fonts), same families/weights as the Framer project */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
