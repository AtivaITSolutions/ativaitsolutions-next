"use client";

import { motion } from "motion/react";
import { Gift, Receipt, CheckCircle } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { WordReveal } from "@/components/fx/WordReveal";
import { PrimaryButton } from "@/components/ui/Buttons";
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

const REWARDS = [
  {
    icon: Receipt,
    tag: "Existing clients",
    amount: "$100 off",
    detail: "your next invoice",
    body: "Already working with us? Refer a new client and get $100 off your next invoice once they come on board.",
  },
  {
    icon: Gift,
    tag: "Non-Ativa or past clients",
    amount: "$100 gift card",
    detail: "no strings attached",
    body: "Not a current client? Refer a business that becomes a successful client and we will send you a $100 gift card.",
  },
];

const STEPS = [
  { title: "Refer someone", desc: "Share the name and details of a business that could use our help." },
  { title: "We connect", desc: "Our team reaches out, understands their goals and gets them started." },
  { title: "You earn", desc: "Once their first payment clears, your reward is on its way." },
];

const TERMS = [
  "Rewards apply only to referrals that meet Ativa IT Solutions' eligibility criteria.",
  "Each referral earns the reward one time only, no matter how many services are purchased.",
  "Rewards are issued only after the referred client's first successful payment.",
  "Rewards cannot be exchanged, transferred or redeemed for cash or other benefits.",
  "Product or service discounts are valid only on annual subscription plans.",
  "Ativa may verify, approve or reject referrals in cases of suspected misuse, fraud or policy violation.",
  "The program may be modified, suspended or discontinued at any time without prior notice.",
];

/* ---------------------------------------------------------------- Hero */
function Hero() {
  return (
    <section
      id="hero"
      className={`relative flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[50px] md:pt-[178px] ${pad}`}
    >
      <MountFade className="flex w-full flex-col gap-10">
        <Caption dot={GREEN}>Referral Program</Caption>
        <h1 className="t-h1-278 w-full text-black">
          Refer <span style={{ color: GREEN }}>&amp;</span> Earn
        </h1>
        <div className="flex w-full xl:justify-end">
          <p className="t-p20-lh30 max-w-[520px] text-black-70">
            Refer Ativa IT Solutions to your network and earn $100 rewards. No purchase required. Just refer and earn.
          </p>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Rewards */
function Rewards() {
  return (
    <section className={`grid w-full max-w-[1920px] grid-cols-1 gap-3 pt-[80px] md:grid-cols-2 md:pt-[120px] ${pad}`}>
      {REWARDS.map((r, i) => {
        const Icon = r.icon;
        return (
          <motion.div
            key={r.tag}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: i * 0.1 }}
            className="relative flex flex-col gap-8 overflow-hidden rounded-3xl bg-dark-black p-8 md:p-10"
          >
            <div
              className="pointer-events-none absolute -top-32 -right-24 h-[320px] w-[320px] rounded-full opacity-20 blur-[100px]"
              style={{ background: GREEN }}
            />
            <div className="relative flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white-10">
                <Icon size={24} color="white" weight="regular" />
              </span>
              <Caption dot={GREEN} color="var(--color-white-60)">
                {r.tag}
              </Caption>
            </div>
            <div className="relative flex flex-col gap-2">
              <p className="font-[family-name:var(--font-clash)] text-[56px] leading-[56px] font-semibold tracking-[-1.6px] text-white xl:text-[72px] xl:leading-[72px]">
                {r.amount}
              </p>
              <p className="t-p16-lh24 text-white-60">{r.detail}</p>
            </div>
            <p className="relative t-p16-lh24-r text-white-60">{r.body}</p>
          </motion.div>
        );
      })}
    </section>
  );
}

/* ---------------------------------------------------------------- Benefits */
function Benefits() {
  const items = ["No limits", "No hidden conditions"];
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-6 pt-[40px] md:flex-row md:gap-3 md:pt-[24px] ${pad}`}>
      {items.map((b) => (
        <div key={b} className="flex flex-1 items-center gap-4 rounded-3xl bg-white px-7 py-6">
          <CheckCircle size={24} weight="fill" color={GREEN} />
          <p className="t-p20-lh36">{b}</p>
        </div>
      ))}
    </section>
  );
}

/* ---------------------------------------------------------------- How it works */
function HowItWorks() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <div className="flex flex-col items-start gap-6">
        <Caption dot={GREEN}>How it works</Caption>
        <WordReveal as="h2" className="t-h3-64 max-w-[720px]">
          Three steps to your reward
        </WordReveal>
      </div>
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: i * 0.08 }}
            className="flex min-h-[240px] flex-col justify-between rounded-3xl bg-white p-8"
          >
            <span className="font-[family-name:var(--font-clash)] text-[48px] leading-[48px] font-semibold tracking-[-1.4px] text-black-20">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-3">
              <p className="t-p24-lh30">{s.title}</p>
              <p className="t-p16-lh24-r text-black-70">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Refer CTA */
function ReferCta() {
  return (
    <section className={`flex w-full max-w-[1920px] pt-[120px] md:pt-[160px] ${pad}`}>
      <motion.div
        {...inView}
        className="flex w-full flex-col items-start gap-8 rounded-3xl bg-white px-6 py-12 md:px-12 md:py-16 xl:flex-row xl:items-center xl:justify-between xl:px-[60px]"
      >
        <div className="flex max-w-[720px] flex-col gap-5">
          <Caption dot={GREEN}>Start referring</Caption>
          <h3 className="t-h3-64">Know someone who could use us?</h3>
          <p className="t-p16-lh24-r max-w-[560px] text-black-70">
            Send us their details and we will take it from there. Share as many referrals as you like.
          </p>
        </div>
        <PrimaryButton href="/contact" variant="secondary">
          Refer Someone
        </PrimaryButton>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Terms */
function Terms() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-10 pt-[120px] md:pt-[160px] xl:flex-row xl:justify-between xl:gap-20 ${pad}`}>
      <div className="flex flex-col gap-5 xl:sticky xl:top-32 xl:h-fit xl:max-w-[360px]">
        <Caption dot={GREEN}>Terms &amp; conditions</Caption>
        <h2 className="t-h3-64">The fine print</h2>
      </div>
      <div className="flex w-full flex-col xl:max-w-[760px]">
        {TERMS.map((t, i) => (
          <motion.div
            key={t}
            {...inView}
            className="flex items-start gap-5 border-t border-black-10 py-7 last:border-b"
          >
            <span className="t-p14-lh20-m shrink-0 text-black-50">{String(i + 1).padStart(2, "0")}</span>
            <p className="t-p16-lh24-r text-black-70">{t}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** /refer-and-earn page. */
export function ReferEarn() {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero />
      <Rewards />
      <Benefits />
      <HowItWorks />
      <ReferCta />
      <Terms />
      <ContactCta
        caption="Want to scale on Walmart?"
        title="Grow your Walmart business with us"
        body="Our Walmart Managed Services strengthen your online presence and drive real results, end to end."
        button="Get Started Today"
      />
    </div>
  );
}
