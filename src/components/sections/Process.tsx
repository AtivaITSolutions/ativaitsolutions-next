"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { img } from "@/lib/framer";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";

const STEPS = [
  { text: "Project Kick-Off", title: "Art Direction and Wireframing", num: ".01", image: "vGg8L4KPOjSWJ9rmLznRqTdJlS8.png" },
  { text: "Design Process", title: "Design and Prototype Process", num: ".02", image: "mWdM7B4GvmCOVTCzo4sazlbO4Tk.png" },
  { text: "Testing", title: "Product Testing, Quality Control", num: ".03", image: "Bl6gxiC5hflBodYZVUrWGCA58.png" },
];

const cardT = { type: "tween" as const, ease: [0.44, 0, 0.56, 1] as [number, number, number, number], duration: 0.5 };

/** Framer "Process Card" (AF2EfgYJz): dark image card when active, white card otherwise. */
function ProcessCard({ s, active }: { s: (typeof STEPS)[number]; active: boolean }) {
  const show = { opacity: active ? 1 : 0 };
  return (
    <motion.div
      className="relative flex w-full flex-col items-start overflow-hidden rounded-3xl pt-7 pr-10 pb-10 pl-7"
      animate={{ backgroundColor: active ? "rgba(0,0,0,0.7)" : "rgb(255,255,255)" }}
      transition={cardT}
    >
      {/* Active-state layers */}
      <motion.p
        className="pointer-events-none absolute top-7 left-7 font-[family-name:var(--font-clash)] text-[278px] leading-[186px] font-semibold tracking-[-8.34px] whitespace-nowrap"
        style={{
          backgroundImage: "linear-gradient(179.997deg, rgba(255,255,255,0.898) 40%, rgba(255,255,255,0) 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
        animate={show}
        transition={cardT}
      >
        Agenza
      </motion.p>
      <motion.div className="absolute right-0 bottom-0 h-[760px] w-full rounded-3xl bg-black-70" animate={show} transition={cardT} />
      <motion.div
        className="absolute right-0 bottom-0 h-[494px] w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${img(s.image)})` }}
        animate={show}
        transition={cardT}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-[170px] w-full bg-[linear-gradient(180deg,rgba(8,10,12,0)_0%,rgb(9,11,13)_100%)]"
        animate={show}
        transition={cardT}
      />

      {/* Inactive top copy */}
      {!active ? (
        <div className="relative z-[1] flex max-w-[272px] flex-col items-start gap-5">
          <p className="t-p14-lh20-m w-[272px] max-w-full text-black-70">{s.text}</p>
          <p className="t-p28-lh30 w-[272px] max-w-full text-black-90">{s.title}</p>
        </div>
      ) : null}

      <motion.div className="w-full overflow-hidden" animate={{ height: active ? 382 : 289 }} transition={cardT} />

      <div className={`relative flex w-full items-end ${active ? "justify-between" : "justify-end"}`}>
        {active ? (
          <div className="z-[1] flex max-w-[272px] flex-1 flex-col items-start gap-5">
            <p className="t-p14-lh20-m text-white-70">{s.text}</p>
            <p className="t-p28-lh30 w-[272px] max-w-full">{s.title}</p>
          </div>
        ) : null}
        <motion.p
          className="relative z-[1] font-[family-name:var(--font-inter)] text-[128px] leading-[93px] font-medium tracking-[-5.12px] whitespace-nowrap"
          animate={{ color: active ? "rgb(255,255,255)" : "rgba(0,0,0,0.1)" }}
          transition={cardT}
        >
          {s.num}
        </motion.p>
      </div>
    </motion.div>
  );
}

/** Framer "Process Section" (vwrito9el + inner yaQrfcG5M): hovered card grows to 2fr. */
export function Process() {
  const [active, setActive] = useState(0);
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden px-[15px] py-[120px] md:px-[30px] md:py-[150px] xl:px-[60px] xl:pt-[108px] xl:pb-[216px]">
      <div className="flex w-full flex-col items-start gap-20 overflow-hidden">
        <div className="flex w-full flex-col items-start gap-3 overflow-hidden xl:flex-row xl:justify-between xl:gap-10">
          <Caption className="z-[2]">Our Process</Caption>
          <div className="flex w-full max-w-[654px] flex-1 flex-col items-start gap-10">
            <WordReveal as="h3" className="t-h3-64 w-full text-left text-dark-black md:max-w-[540px] xl:max-w-none">
              From Vision to Measurable Value
            </WordReveal>
            <p className="t-p16-lh24-r w-full max-w-[340px] text-left text-dark-gray md:max-w-[426px]">
              From breakthrough portfolios to performance-driven platforms, our numbers speak louder than words.
            </p>
          </div>
        </div>

        {/* Desktop: hover-expanding row */}
        <div className="hidden w-full items-start gap-3 overflow-hidden xl:flex">
          {STEPS.map((s, k) => (
            <motion.div
              key={s.num}
              className="min-w-0"
              onMouseEnter={() => setActive(k)}
              animate={{ flexGrow: active === k ? 2 : 1 }}
              style={{ flexBasis: 0 }}
              transition={{ type: "tween", ease: [0.56, 0.22, 0.05, 0.99], duration: 0.8 }}
            >
              <ProcessCard s={s} active={active === k} />
            </motion.div>
          ))}
        </div>

        {/* Tablet/phone: stacked white cards */}
        <div className="flex w-full flex-col gap-3 xl:hidden">
          {STEPS.map((s) => (
            <ProcessCard key={s.num} s={s} active={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
