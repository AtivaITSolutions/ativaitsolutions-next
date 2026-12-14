import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { NotFoundHero } from "@/components/sections/inner/NotFoundHero";

export const metadata: Metadata = { title: "404 - Ativa IT Solutions" };

/** Framer page "/404" (tabFcvrpL). Rendered for every unknown URL, including /404. */
export default function NotFound() {
  return (
    <Shell template="main">
      <NotFoundHero />
    </Shell>
  );
}
