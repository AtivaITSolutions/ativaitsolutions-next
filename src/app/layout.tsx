import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ativa IT Solutions | Digital Growth Agency",
  description:
    "Ativa IT Solutions is a digital growth agency offering SEO, PPC, social media marketing, website and app development, and Amazon, Walmart and Shopify marketplace services.",
  icons: { icon: "/ativa-favicon.png" },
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
