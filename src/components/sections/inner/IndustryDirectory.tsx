"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { topLevel, type Industry } from "@/lib/industries";
import { Caption } from "@/components/ui/Bits";
import { IndustryIcon } from "@/components/ui/IndustryIcon";
import { MountFade } from "@/components/sections/inner/PageHero";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];
const pad = "px-[15px] md:px-[30px] xl:px-[60px]";

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.8 },
};

/* ---------------------------------------------------------------- Hero */
function Hero({ count }: { count: number }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white pt-[150px] pb-[70px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col items-center gap-6 text-center">
        <Caption dot={GREEN}>Industries we serve</Caption>
        <h1 className="t-h2-120 w-full max-w-[1100px] text-center">The industries we help grow</h1>
        <p className="t-p20-lh30 max-w-[640px] text-black-70">
          From software to manufacturing, we build marketing that speaks your industry&apos;s language.
          Explore {count} industries and the specialist sectors inside them to see how Ativa drives growth in yours.
        </p>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Card */
function Card({ industry, i }: { industry: Industry; i: number }) {
  return (
    <motion.div
      {...inView}
      transition={{ type: "tween", ease: REVEAL, duration: 0.7, delay: (i % 3) * 0.06 }}
      className="group flex h-full flex-col justify-between gap-8 rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8"
    >
      <Link href={`/industries/${industry.slug}`} className="flex flex-col gap-6">
        <div className="flex w-full items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black-10 transition-all duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
            <IndustryIcon name={industry.icon} size={26} className="text-dark-black" />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-off-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white">
            <ArrowUpRight size={18} className="text-dark-black" />
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <p className="t-p24-lh30 transition-colors duration-500 group-hover:text-white">{industry.title}</p>
          <p className="t-p16-lh24-r text-black-70 transition-colors duration-500 group-hover:text-white-60">{industry.summary}</p>
        </div>
      </Link>

      {industry.children.length > 0 ? (
        <div className="flex flex-wrap gap-2 border-t border-black-10 pt-6 transition-colors duration-500 group-hover:border-white-20">
          {industry.children.map((c) => (
            <Link
              key={c.path}
              href={`/industries/${c.path}`}
              className="rounded-full border border-black-10 px-4 py-1.5 transition-colors duration-300 hover:border-[var(--color-green)] group-hover:border-white-20 group-hover:hover:border-[var(--color-green)]"
            >
              <span className="t-p14-lh20-m text-black-70 transition-colors duration-500 group-hover:text-white-60">{c.title}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}

/** /industries — grid of top-level industries with their sub-industries. */
export function IndustryDirectory({ industries }: { industries: Industry[] }) {
  const tops = topLevel(industries);
  return (
    <div className="flex w-full flex-col items-center">
      <Hero count={tops.length} />
      <section className={`flex w-full max-w-[1920px] flex-col gap-12 pb-[120px] md:gap-16 md:pb-[160px] ${pad}`}>
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tops.map((industry, i) => (
            <Card key={industry.path} industry={industry} i={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
