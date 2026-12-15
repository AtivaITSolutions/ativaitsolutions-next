"use client";

import { motion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { MountFade } from "@/components/sections/inner/PageHero";

export type LegalBlock = {
  caption: string;
  lead?: string;
  paragraphs: string[];
  points?: string[];
  /** Last block: sentence ending with the email link */
  contact?: string;
};

const pop = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0 },
  transition: { type: "spring" as const, stiffness: 111, damping: 30, mass: 1 },
};

/** Framer Terms of Use / Privacy Policy pages (MgGvBWuhj, Y_j79Ix9L). */
export function LegalPage({ title, heroPadX, blocks }: { title: string; heroPadX: string; blocks: LegalBlock[] }) {
  return (
    <>
      <section
        id="hero"
        className={`flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-[15px] pt-[178px] pb-[62px] md:flex-row md:px-[30px] ${heroPadX}`}
      >
        <motion.h2
          className="t-h2-120 w-full text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "tween", ease: ease.reveal, duration: 1, delay: 0.25 }}
        >
          {title}
        </motion.h2>
      </section>

      <section className="relative z-[2] flex w-full max-w-[1920px] flex-col items-start overflow-hidden px-[15px] pt-5 md:px-[30px] md:py-[108px] xl:pr-[75px] xl:pl-[60px]">
        <MountFade className="flex w-full flex-col items-start gap-[60px] overflow-hidden xl:gap-20">
          {blocks.map((b) => (
            <motion.div
              key={b.caption}
              {...pop}
              className="flex w-full flex-col items-start gap-[30px] xl:flex-row xl:justify-between xl:gap-2.5"
            >
              <Caption>{b.caption}</Caption>
              <div className="flex w-full max-w-[665px] flex-1 flex-col items-end gap-7 overflow-hidden">
                {b.lead ? <h6 className="t-h6-24 w-full text-dark-black">{b.lead}</h6> : null}
                {b.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="t-p16-lh24-r w-full text-black-70">
                    {p}
                  </p>
                ))}
                {b.points ? (
                  <div className="flex w-full flex-col items-start gap-6 overflow-hidden">
                    {b.points.map((pt) => (
                      <div key={pt} className="flex w-full items-center gap-4">
                        <CheckCircle size={24} color="var(--color-black)" weight="light" />
                        <p className="t-p16-lh24-silver flex-1 font-normal text-black-70">{pt}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {b.contact ? (
                  <p className="t-p16-lh24-r w-full text-black-70">
                    {b.contact}{" "}
                    <a href="mailto:info@ativaitsolutions.com" className="link-underline text-black">
                      info@ativaitsolutions.com
                    </a>
                  </p>
                ) : null}
              </div>
            </motion.div>
          ))}
        </MountFade>
      </section>
    </>
  );
}

export const TERMS: LegalBlock[] = [
  {
    caption: "Last Updated",
    lead: "Our Terms of Use page was updated on September 1, 2025. As a creative agency, we value clarity and transparency with everyone who interacts with our work.",
    paragraphs: [
      "These terms are designed to explain the rules of engagement when using our websites, our resources, or reviewing our portfolio. Since our services, technologies, and offerings evolve we may revise these terms from time to time. Any changes will effect once they are posted on this page, and we encourage you to revisit this section regularly to remain Informed.",
    ],
  },
  {
    caption: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using our website, you confirm that you understand and to be bound by these Terms of Use. This agreement applies to all visitors, client, collaborators, and user of our sites, regardless of whether your interactions is casual browsing, researching our services, engaging with us on a project. If you do not agree with any of these terms, you must discontinue using the site immediately.",
      "These terms act as a mutual understanding between you and our agency, ensuring that your use of our website remain fair, respectful and lawful. Continued usage also indicate acknowledgment of any updates or revisions made in the future.",
    ],
  },
  {
    caption: "Use of Our Content",
    paragraphs: [
      "All materials, designs, images, logos, copywriting, videos, and other creative assets are on this website are the sole intellectual properties of Ativa IT Solutions, unless otherwise credited. These works are protected by copyright, trademarks, and other applicable intellectuals  property laws. Unauthorized use—including copying, distributing or repurposing content for commercial or personal gain—is strictly prohibited without prior written consent.",
    ],
    points: [
      "All website content is owned by our agency.",
      "Non-commercial use is allowed with credit.",
      "Copying or modifying without consent is prohibited.",
    ],
  },
  {
    caption: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to third-party platforms, partner site or external resources that provide additional information or context. These links are included for convenience, research, and inspiration, but we do not control or endorse the content, accuracy, or security of these external sites",
    ],
  },
  {
    caption: "Limitation of Liability",
    paragraphs: [
      "We strive to ensure that our website remains accessible, accurate, and free of disruption However, we cannot guarantee that all information will always be error-free, up to date, or uninterrupted. The website and its contents are provided “as is” without warranties of any kind.",
      "Our agency shall not be held liable for direct, indirect, incidental, consequential damages resulting from your use of—or inability to use—our site",
    ],
  },
  {
    caption: "Contact Information",
    paragraphs: [],
    contact: "If you have any questions, concerns, or requests regarding these Terms of Use, please reach out to us directly",
  },
];

export const PRIVACY: LegalBlock[] = [
  {
    caption: "Last Updated",
    lead: "Our Privacy Policy page was updated on September 1, 2025. As a creative agency, We take your privacy seriously and are committed to safeguarding the information you share.",
    paragraphs: [
      "As our services and technologies evolve, we may revise this policy to reflect new practice industry standards, or legal requirements. Updates will be posted on this pages, and by continuing to use our website after revisions, you acknowledge and agree to the updated terms. We encourage you to review this policy regularly to stay informed about how your data is collected, used, and protected.",
    ],
  },
  {
    caption: "Information We Collect",
    paragraphs: [
      "When you interact with our websites, we collect personal information such as your name, email address, phone number, or company detail when you voluntarily submit them forms or inquiries. We also gather non personal information like browser type, device, IP address and pages visited to help us understand user behavior and improve our website’s usage. Cookies and similar technologies may be used to enhance your browsing experience",
    ],
  },
  {
    caption: "How We Use Your Information",
    paragraphs: [
      "The information we collect is used solely to enhance your experience with our agency and provide better services. Personal details submitted through forms allow us to respond to inquiries, provide proposals, and build professional relationships. Analytical data is used to track website performance, identify areas for improvement, and ensure smooth navigation for visitors.",
    ],
    points: [
      "To respond to inquiries and provide services.",
      "To improve website performance and user experience.",
      "To send updates or marketing, only if you opt in.",
    ],
  },
  {
    caption: "Data Protection & Security",
    paragraphs: [
      "We implement appropriate security measure both technical and organizational safeguard your personal data against unauthorized access, alterations, disclosures, or destructions. While no system is completely immune to risks, we continuously review and upgrade our security practices to minimize vulnerabilities. Access to your data is limited to authorized personnel who require it for business purposes",
    ],
  },
  {
    caption: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to external website for reference or inspiration. Please note that once you leave our site we are not responsible for how those external platform handle your data. We recommend reviewing their privacy policies to understand how your details will be collected, stored, and used. ",
      "While we carefully choose resources we link to, responsibility for your interactions with those websites lies solely with you.",
    ],
  },
  {
    caption: "Contact Information",
    paragraphs: [],
    contact: "If you have any questions, concerns, or requests regarding these Privacy Policy, please reach out to us directly",
  },
];
