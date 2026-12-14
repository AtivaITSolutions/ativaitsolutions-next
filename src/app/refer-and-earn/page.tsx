import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { ReferEarn } from "@/components/sections/inner/ReferEarn";

export const metadata: Metadata = {
  title: "Refer and Earn - Ativa IT Solutions",
  description:
    "Refer Ativa IT Solutions to your network and earn $100 rewards. No purchase required. Just refer and earn.",
};

/** /refer-and-earn - referral program page (Inner-Template). */
export default function ReferAndEarn() {
  return (
    <Shell template="inner">
      <ReferEarn />
    </Shell>
  );
}
