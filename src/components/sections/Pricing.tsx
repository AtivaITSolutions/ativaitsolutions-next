"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Check } from "@phosphor-icons/react";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { PricingButton } from "@/components/ui/Buttons";

type Plan = {
  name: string;
  time: string;
  monthly: string;
  yearly: string;
  per: [string, string];
  desc: string;
  points: string[];
  featured?: boolean;
  delay: number;
};

const PLANS: Plan[] = [
  {
    name: "Low-budget",
    time: "4-7 Days",
    monthly: "$500",
    yearly: "$700",
    per: ["/Month", "/Year"],
    desc: "Have design ready to build? Or small budget?",
    points: ["Wireframe-ready project required", "UI design using Figma or Framer", "Online/remote collaboration", "4 to 7 day turnaround", "Weekday delivery only"],
    delay: 0.2,
  },
  {
    name: "Standard Plan",
    time: "15 Days",
    monthly: "$5.000",
    yearly: "$8.000",
    per: ["/Month", "/Year"],
    desc: "For growing rands ready to scale",
    points: ["Wireframe assistance optional", "Design in Figma or Framer", "Flexible remote delivery", "Detailed iteration & review flow", "Weekday-only execution"],
    featured: true,
    delay: 0.4,
  },
  {
    name: "For Advanced Project",
    time: "3-6 Month",
    monthly: "Contact",
    yearly: "Contact",
    per: ["", ""],
    desc: "For enterprises and complex design systems",
    points: ["Consultation-based scoping", "Custom UX/UI, design system creation", "Deep collaboration with your team", "Phased delivery model", "Full-stack design integration"],
    delay: 0.3,
  },
];

const spr = { type: "spring" as const, duration: 0.4, bounce: 0.2 };

/** Framer "Pricing Switch" (Pj0RsZKgt): price rolls between monthly/yearly values. */
function PriceSwitch({ a, b, yearly }: { a: string; b: string; yearly: boolean }) {
  return (
    <div className="flex h-[52px] flex-col items-center overflow-hidden">
      <motion.div className="flex flex-col items-start gap-2.5" animate={{ y: yearly ? -62 : 0 }} transition={spr}>
        <h4 className="t-h4-48 whitespace-nowrap">{a}</h4>
        <h4 className="t-h4-48 whitespace-nowrap" aria-hidden={!yearly}>
          {b}
        </h4>
      </motion.div>
    </div>
  );
}

/** Framer "Pricing Card" (Ix02YmO7V). */
function PricingCard({ p, yearly }: { p: Plan; yearly: boolean }) {
  return (
    <motion.div
      className="flex w-full flex-col items-center gap-6 overflow-hidden rounded-3xl bg-dark-black p-5 xl:flex-1"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ type: "tween", ease: [0.68, 0, 0.22, 0.83], duration: 0.8, delay: p.delay }}
    >
      <div className="flex w-full flex-col items-start overflow-hidden rounded-3xl" style={{ background: p.featured ? "rgb(29,29,29)" : undefined }}>
        <div className="flex w-full items-center overflow-hidden pt-[17px] pr-5 pl-6">
          <div className="flex flex-1 items-center gap-2 overflow-hidden">
            <span className="h-[9px] w-[9px] rounded-full bg-white" />
            <p className="t-p16-lh52 flex-1">{p.name}</p>
          </div>
          <div className="flex items-center justify-center rounded-[100px] border border-white-10 px-4 py-3">
            <p className="t-p14-lh20 text-gray">{p.time}</p>
          </div>
        </div>
        <div className="flex w-full items-end pt-[46px] pb-[30px] pl-6">
          <PriceSwitch a={p.monthly} b={p.yearly} yearly={yearly} />
          <p className="t-p14-lh25 flex-1 text-white">{yearly ? p.per[1] : p.per[0]}</p>
        </div>
        <div className="flex w-full items-center pl-6">
          <p className="t-p14-lh25 flex-1 text-white-60">{p.desc}</p>
        </div>
        <div className="flex w-full items-center justify-center pt-[33px] pr-[13px] pb-5 pl-4">
          <PricingButton href="/contact" variant={p.featured ? "secondary" : "primary"} className="w-full">
            Choose Plan
          </PricingButton>
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-[54px] border-t border-white-10 px-6 py-10">
        <p className="t-p18-lh28 w-full">What&apos;s included:</p>
        <div className="flex w-full flex-col items-start gap-6 overflow-hidden">
          {p.points.map((pt) => (
            <div key={pt} className="flex w-full items-center gap-4 overflow-hidden">
              <span className="flex items-center rounded-[100px] bg-dark-gray p-1.5">
                <Check size={12} color="#fff" weight="bold" />
              </span>
              <p className="t-p16-lh24-silver flex-1">{pt}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/** Framer "Pricing Section" (bYHTca0dX): monthly/yearly variants. */
export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="flex w-full max-w-[1920px] items-center overflow-hidden px-3">
      <div data-nav-dark className="flex w-full flex-col items-start gap-[78px] overflow-hidden rounded-3xl bg-black px-[15px] py-[120px] md:px-[30px] md:py-[150px] xl:px-12 xl:py-[108px]">
        <div className="flex w-full flex-col items-start gap-10 md:gap-[30px] xl:flex-row xl:items-center xl:gap-0">
          <div className="flex w-full flex-1 flex-col items-start gap-3 xl:gap-[60px]">
            <Caption dot="var(--color-off-gray)" color="var(--color-off-gray)">
              Our Pricing
            </Caption>
            <div className="flex w-full items-start">
              <WordReveal as="h2" className="t-h2-120 whitespace-pre text-white">
                {"Pricing "}
              </WordReveal>
              <p className="t-p28-lh28 hidden text-white-50 md:block">(3)</p>
            </div>
          </div>

          {/* Monthly / Yearly toggle */}
          <div className="relative flex w-full max-w-[250px] flex-1 items-center rounded-[100px] bg-dark-black p-2">
            <motion.span
              className="absolute top-2 z-[1] h-12 w-[117px] overflow-hidden rounded-[40px] border border-white-10 bg-white-10"
              animate={{ left: yearly ? "calc(100% - 117px - 7.5px)" : "8px" }}
              transition={{ type: "spring", stiffness: 300, damping: 60, mass: 1 }}
            />
            {(["Monthly", "Yearly"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setYearly(l === "Yearly")}
                className="relative z-[2] flex flex-1 cursor-pointer items-center justify-center rounded-[40px] bg-transparent px-6 py-3"
              >
                <span className="t-p16-lh24 text-white">{l}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-3 overflow-hidden xl:flex-row">
          {PLANS.map((p) => (
            <PricingCard key={p.name} p={p} yearly={yearly} />
          ))}
        </div>
      </div>
    </section>
  );
}
