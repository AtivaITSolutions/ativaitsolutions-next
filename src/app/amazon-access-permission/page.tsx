import type { Metadata } from "next";
import { Shell } from "@/components/sections/Shell";
import { KnowledgeArticle } from "@/components/sections/inner/KnowledgeArticle";

export const metadata: Metadata = {
  title: "Amazon Access & Permission - Ativa IT Solutions",
  description:
    "Why Ativa IT Solutions asks for view-only access to your Amazon account, and a step-by-step guide to granting the right permissions.",
};

/** /amazon-access-permission - Knowledge Base article (Inner-Template). */
export default function AmazonAccessPermission() {
  return (
    <Shell template="inner">
      <KnowledgeArticle />
    </Shell>
  );
}
