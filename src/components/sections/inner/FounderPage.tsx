"use client";

import { motion } from "motion/react";
import { EnvelopeSimple, LinkedinLogo } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { MountFade } from "@/components/sections/inner/PageHero";
import { ContactCta } from "@/components/sections/inner/ContactCta";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];
const pad = "px-[15px] md:px-[30px] xl:px-[60px]";

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.9 },
};

type Person = {
  name: string;
  role: string;
  bio: string;
  email?: string;
  linkedin?: string;
};

function Socials({ p }: { p: Person }) {
  return (
    <div className="flex items-center gap-2">
      {p.linkedin ? (
        <a
          href={p.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.name} on LinkedIn`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white-20 transition-colors duration-500 hover:border-transparent hover:bg-[var(--color-green)]"
        >
          <LinkedinLogo size={18} color="var(--color-white)" weight="regular" />
        </a>
      ) : null}
      {p.email ? (
        <a
          href={`mailto:${p.email}`}
          aria-label={`Email ${p.name}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white-20 transition-colors duration-500 hover:border-transparent hover:bg-[var(--color-green)]"
        >
          <EnvelopeSimple size={18} color="var(--color-white)" weight="regular" />
        </a>
      ) : null}
    </div>
  );
}

const FOUNDER: Person = {
  name: "Disha Thakkar",
  role: "Founder & CEO",
  bio: "Disha leads Ativa IT Solutions with a rare mix of deep technical knowledge and a genuine care for the people around her. She sets a high bar for the work, stays curious about new tools and ideas, and keeps every meeting focused and positive. Her commitment to quality and to client success is the standard the whole team is built around.",
  email: "disha@ativaitsolutions.com",
  linkedin: "https://www.linkedin.com/in/disha-thakkar-/",
};

/* ---------------------------------------------------------------- Hero */
function Hero() {
  return (
    <section
      id="hero"
      className={`relative flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[70px] md:pt-[178px] md:pb-[90px] ${pad}`}
    >
      <MountFade className="flex w-full flex-col gap-10">
        <Caption dot={GREEN}>Leadership</Caption>
        <h1 className="t-h1-278 w-full text-black">Founder</h1>
        <div className="flex w-full xl:justify-end">
          <p className="t-p20-lh30 max-w-[520px] text-black-70">
            A true founder does not just build a company. They build a vision that inspires others to believe, create
            and lead.
          </p>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Founder profile */
function FounderProfile() {
  return (
    <section className={`flex w-full max-w-[1920px] ${pad}`}>
      <motion.div
        {...inView}
        className="relative flex w-full flex-col gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-10 md:px-10 md:py-12 xl:flex-row xl:items-center xl:gap-16 xl:px-[60px] xl:py-16"
      >
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]"
          style={{ background: GREEN }}
        />
        <div className="relative flex shrink-0 items-center justify-center">
          <div
            className="h-[240px] w-[240px] rounded-full bg-cover bg-center md:h-[320px] md:w-[320px]"
            style={{ backgroundImage: "url(/founder-image.webp)" }}
            role="img"
            aria-label={`${FOUNDER.name}, ${FOUNDER.role}`}
          />
        </div>
        <div className="relative flex flex-1 flex-col items-start gap-6">
          <Caption dot={GREEN} color="var(--color-white)">
            {FOUNDER.role}
          </Caption>
          <h2 className="t-h3-64 text-white">{FOUNDER.name}</h2>
          <p className="t-p16-lh24-r max-w-[640px] text-white-60">{FOUNDER.bio}</p>
          <Socials p={FOUNDER} />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Community */
function Community() {
  return (
    <section className={`flex w-full max-w-[1920px] pt-[120px] md:pt-[160px] ${pad}`}>
      <motion.div
        {...inView}
        className="flex w-full flex-col items-start gap-6 rounded-3xl bg-white px-6 py-12 md:px-12 md:py-16 xl:flex-row xl:items-center xl:justify-between xl:px-[60px]"
      >
        <div className="flex max-w-[760px] flex-col gap-6">
          <Caption dot={GREEN}>Ativa Founder Social Network</Caption>
          <h3 className="t-h3-64">A network built for founders</h3>
          <p className="t-p16-lh24-r max-w-[620px] text-black-70">
            We are building a community where founders and entrepreneurs connect, share what they are learning and help
            each other grow. If that sounds like you, we would love to have you in the room.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/** /founder page. */
export function FounderPage() {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero />
      <FounderProfile />
      <Community />
      <ContactCta />
    </div>
  );
}
