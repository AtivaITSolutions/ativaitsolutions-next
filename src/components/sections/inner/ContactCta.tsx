"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { PrimaryButton } from "@/components/ui/Buttons";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.9 },
};

/**
 * Shared closing CTA band (dark, green glow) used on the Founder, Refer & Earn
 * and Knowledge Base pages. Mirrors the "Ready to take your digital presence to
 * the next level?" block from the live site, rebuilt in the template style.
 */
export function ContactCta({
  caption = "Let's talk",
  title = "Ready to take your digital presence to the next level?",
  body = "Tell us about your goals and challenges, and we will show you how Ativa can help you build, improve and grow.",
  button = "Book a Free Call",
  href = "/contact",
}: {
  caption?: string;
  title?: string;
  body?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] pb-[60px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-16 md:px-12 md:py-24 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[120px]"
      >
        <div
          className="pointer-events-none absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
          style={{ background: GREEN }}
        />
        <div className="relative flex max-w-[900px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">
            {caption}
          </Caption>
          <h2 className="t-h3-64 text-white">{title}</h2>
          <p className="t-p16-lh24-r max-w-[560px] text-white-60">{body}</p>
        </div>
        <div className="relative">
          <PrimaryButton href={href}>{button}</PrimaryButton>
        </div>
      </motion.div>
    </section>
  );
}
