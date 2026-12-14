/**
 * Ativa IT Solutions social media profiles.
 * Single source of truth for footer, about, blog and card social links.
 */
export type SocialKey = "facebook" | "instagram" | "youtube" | "linkedin";

export const SOCIAL_LINKS: { key: SocialKey; label: string; href: string }[] = [
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/ativabiz.net" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/ativait_solutions" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@AtivaITSolutions" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/ativa-it-solutions/" },
];
