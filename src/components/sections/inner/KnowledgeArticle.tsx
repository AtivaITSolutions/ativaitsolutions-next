"use client";

import { motion } from "motion/react";
import { MagnifyingGlass, Package, Images, CheckCircle, XCircle } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { WordReveal } from "@/components/fx/WordReveal";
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

const COLLECT = [
  {
    icon: MagnifyingGlass,
    title: "High-performing search terms",
    desc: "We review the keywords driving your top Amazon ad campaigns, then apply them to your Walmart content and ads and add them to your Walmart keyword tracking.",
  },
  {
    icon: Package,
    title: "Best-selling SKUs",
    desc: "Your top Amazon sellers are prioritised for Walmart content, optimisation and ads. For strong products that are inactive on Walmart, we create new listings.",
  },
  {
    icon: Images,
    title: "Content, images & attributes",
    desc: "Your Amazon listing details serve as a reference so your Walmart content stays accurate and consistent across both marketplaces.",
  },
];

const STEPS = [
  {
    title: "Send an Authorized Partner invitation",
    points: [
      "In Seller Central, open User Management, then Authorized Partners.",
      "Click Add Authorized Partner and copy the generated invite link.",
      "Share the link with your Ativa representative on the onboarding call, or email it to info@ativaitsolutions.com.",
    ],
  },
  {
    title: "We accept your invitation",
    points: ["Once we accept, Seller Central will guide you to the permissions screen shown in the next step."],
  },
  {
    title: "Enable the required permissions",
    points: ["Grant the access levels listed below, then connect your API key to finish."],
  },
];

const PERMISSIONS: { label: string; value: string; granted: boolean }[] = [
  { label: "Advertising", value: "View access (View & Edit only if we manage your ad campaigns)", granted: true },
  { label: "Inventory", value: "View & Edit access", granted: true },
  { label: "Reports", value: "Access to all available reports", granted: true },
  { label: "Store Design", value: "View access", granted: true },
  { label: "Settings", value: "No access required", granted: false },
  { label: "Not required", value: "Media, Order management & refunds, Appeals, Pricing automation", granted: false },
];

/* ---------------------------------------------------------------- Hero */
function Hero() {
  return (
    <section
      id="hero"
      className={`relative flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[50px] md:pt-[178px] ${pad}`}
    >
      <MountFade className="flex w-full flex-col gap-10">
        <nav className="flex items-center gap-2">
          <span className="t-p16-lh20">Knowledge Base</span>
          <span className="t-p16-lh20">/</span>
          <span className="t-p16-lh20-sb">Amazon Access & Permission</span>
        </nav>
        <h1 className="t-h2-120 w-full text-black">Amazon Access &amp; Permission</h1>
        <div className="flex w-full xl:justify-end">
          <p className="t-p20-lh30 max-w-[520px] text-black-70">
            Why we ask for view-only access to your Amazon account, and exactly how to grant it.
          </p>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Why */
function Why() {
  return (
    <motion.section
      {...inView}
      className={`flex w-full max-w-[1920px] flex-col gap-8 pt-[80px] md:pt-[120px] xl:flex-row xl:items-start xl:justify-between ${pad}`}
    >
      <Caption dot={GREEN} className="xl:pt-4">
        Why we ask
      </Caption>
      <div className="flex w-full max-w-[860px] flex-col gap-8">
        <p className="font-[family-name:var(--font-inter)] text-[26px] leading-[34px] font-medium tracking-[-0.8px] text-dark-black md:text-[36px] md:leading-[46px]">
          View-only access to your Amazon account lets us gather the data that guides your Walmart optimisation and
          advertising.
        </p>
        <p className="t-p16-lh24-r max-w-[640px] text-black-70">
          We never need to make changes on Amazon. Read-only access is enough for us to learn what already works for
          your brand and carry those wins over to Walmart, so you launch there with a head start instead of from
          scratch.
        </p>
      </div>
    </motion.section>
  );
}

/* ---------------------------------------------------------------- What we collect */
function Collect() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <div className="flex flex-col items-start gap-6">
        <Caption dot={GREEN}>What we collect</Caption>
        <WordReveal as="h2" className="t-h3-64 max-w-[760px]">
          The signals we carry over to Walmart
        </WordReveal>
      </div>
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {COLLECT.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: i * 0.08 }}
              className="flex min-h-[280px] flex-col justify-between rounded-3xl bg-white p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black-10">
                <Icon size={24} color="var(--color-dark-black)" weight="regular" />
              </span>
              <div className="flex flex-col gap-3">
                <p className="t-p24-lh30">{c.title}</p>
                <p className="t-p16-lh24-r text-black-70">{c.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Steps */
function Steps() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] xl:flex-row xl:justify-between xl:gap-20 ${pad}`}>
      <div className="flex flex-col gap-5 xl:sticky xl:top-32 xl:h-fit xl:max-w-[360px]">
        <Caption dot={GREEN}>How to grant access</Caption>
        <h2 className="t-h3-64">Three quick steps</h2>
        <p className="t-p16-lh24-r text-black-70">
          It takes a few minutes in Seller Central. Follow these in order.
        </p>
      </div>
      <div className="flex w-full flex-col xl:max-w-[820px]">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            {...inView}
            className="flex w-full flex-col gap-5 border-t border-black-10 py-8 last:border-b md:flex-row md:gap-10 md:py-10"
          >
            <span className="font-[family-name:var(--font-clash)] text-[48px] leading-[48px] font-semibold tracking-[-1.4px] text-black-20 md:w-[100px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-1 flex-col gap-4">
              <p className="t-p24-lh30">{s.title}</p>
              <div className="flex flex-col gap-3">
                {s.points.map((pt) => (
                  <div key={pt} className="flex items-start gap-3">
                    <CheckCircle size={22} weight="fill" color={GREEN} className="mt-0.5 shrink-0" />
                    <p className="t-p16-lh24-r text-black-70">{pt}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Permission levels */
function Levels() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <div className="flex flex-col items-start gap-6">
        <Caption dot={GREEN}>Permission levels</Caption>
        <WordReveal as="h2" className="t-h3-64 max-w-[760px]">
          Exactly what to switch on
        </WordReveal>
      </div>
      <motion.div {...inView} className="flex w-full flex-col overflow-hidden rounded-3xl bg-white">
        {PERMISSIONS.map((p, i) => (
          <div
            key={p.label}
            className={`flex flex-col gap-3 px-6 py-6 md:flex-row md:items-center md:gap-8 md:px-10 ${
              i < PERMISSIONS.length - 1 ? "border-b border-black-10" : ""
            }`}
          >
            <div className="flex items-center gap-3 md:w-[260px]">
              {p.granted ? (
                <CheckCircle size={22} weight="fill" color={GREEN} className="shrink-0" />
              ) : (
                <XCircle size={22} weight="fill" color="var(--color-black-20)" className="shrink-0" />
              )}
              <p className="t-p20-lh36">{p.label}</p>
            </div>
            <p className="t-p16-lh24-r flex-1 text-black-70">{p.value}</p>
          </div>
        ))}
      </motion.div>
      <p className="t-p16-lh24-r text-black-70">
        Lastly, connect your API key so reporting stays in sync. If anything looks different in your account, email{" "}
        <a href="mailto:info@ativaitsolutions.com" className="link-underline text-black">
          info@ativaitsolutions.com
        </a>{" "}
        and we will walk you through it.
      </p>
    </section>
  );
}

/** /amazon-access-permission knowledge base article. */
export function KnowledgeArticle() {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero />
      <Why />
      <Collect />
      <Steps />
      <Levels />
      <ContactCta
        caption="Want to scale on Walmart?"
        title="Ready to grow your Walmart business?"
        body="We run Walmart Managed Services end to end, from content and optimisation to advertising and reporting."
        button="Get Started Today"
      />
    </div>
  );
}
