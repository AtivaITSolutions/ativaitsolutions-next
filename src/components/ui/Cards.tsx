"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { img, ease } from "@/lib/framer";
import type { Project } from "@/data/projects";
import { Counter } from "@/components/fx/Counter";
import { LoadingBar, SocialIcon } from "@/components/ui/Bits";
import { SOCIAL_LINKS } from "@/data/social";

/** Framer "Project Card" (eS5oBnwV1). */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/project/${p.slug}`} className="flex w-full items-center gap-2.5">
      <motion.div
        className="flex w-full flex-col items-start overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0 }}
        transition={{ type: "tween", ease: ease.project, duration: 0.8 }}
      >
        <div className="flex w-full items-center justify-center overflow-hidden rounded-3xl">
          <motion.div
            className="h-[535px] w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${img(p.cover)})` }}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", duration: 2.8, bounce: 0.25 }}
          />
        </div>
        <div className="flex w-full items-center overflow-hidden rounded-2xl p-6">
          <div className="flex flex-1 items-center gap-2 overflow-hidden">
            <p className="t-p14-lh20-m whitespace-nowrap">{p.num}</p>
            <p className="t-p20-lh36 flex-1">{p.title}</p>
          </div>
          <p className="t-p16-lh24-r whitespace-nowrap text-pale-gray">{p.year}</p>
        </div>
      </motion.div>
    </Link>
  );
}

const ABOUT_CARDS = [
  { bg: "ynOCj48fnTiFCRA7qDZt35SwII.png", start: 50, end: 100, suffix: "+", text: "Projects successfully launched worldwide." },
  { bg: "KDNhfIULEy7BwXB0JC6eeVwuSzA.png", start: 4, end: 12, suffix: "", text: "Countries served across global markets." },
  { bg: "5SimHvTtnKt99GUyP1MdgPaieOQ.png", start: 3, end: 9, suffix: " yrs", text: "Delivering digital solutions that scale." },
  { bg: "STftmH1AadDacQ2Pgfb7jGqoLv8.png", start: 50, end: 98, suffix: "%", text: "Client retention across engagements." },
];

/** Framer "About Card" (NOFEz3qLb): 4 variants that cycle every 7s. */
export function AboutCard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % ABOUT_CARDS.length), 7000);
    return () => clearTimeout(t);
  }, [i]);
  const c = ABOUT_CARDS[i];

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-[108px] overflow-hidden rounded-2xl px-[21px] py-7">
      <AnimatePresence initial={false}>
        <motion.div
          key={c.bg}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${img(c.bg)})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "tween", ease: ease.agenzo, duration: 0.4 }}
        />
      </AnimatePresence>

      <div className="relative flex w-full flex-col items-start gap-5">
        <div className="flex w-full items-center">
          <p className="t-p16-lh24-ls0 flex-1 text-dark-black">Ativa Fact</p>
          <p className="t-p14-lh18 text-pale-gray">{`0${i + 1}/04`}</p>
        </div>
        <div className="flex h-0.5 w-full items-center gap-2 overflow-hidden">
          {ABOUT_CARDS.map((_, k) => (
            <LoadingBar key={`${i}-${k}`} state={k === i ? "active" : "idle"} />
          ))}
        </div>
      </div>

      <div className="relative z-[2] flex w-full flex-col items-start gap-6">
        <Counter
          key={i}
          start={c.start}
          end={c.end}
          suffix={c.suffix}
          className="text-center font-[family-name:var(--font-clash)] text-[80px] leading-[80px] font-semibold tracking-[-2.4px] text-white"
        />
        <p className="t-p14-lh18-m w-full text-white">{c.text}</p>
      </div>

      {/* bottom shade (Framer "Blur") */}
      <div className="absolute -bottom-2 z-[1] h-1/2 w-full rounded-2xl bg-[linear-gradient(0deg,rgb(0,0,0)_0%,rgba(0,0,0,0)_100%)]" />
    </div>
  );
}

/** Corner bracket strokes used on Member Card. */
function Corner({ d, className }: { d: string; className: string }) {
  return (
    <svg className={`absolute h-3.5 w-3.5 ${className}`} viewBox="0 0 15 14" fill="none">
      <path d={d} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
    </svg>
  );
}

/** Framer "Member Card" (cnFkMAjY3). */
export function MemberCard({
  title,
  image,
  tag,
  name,
}: {
  title: string;
  image: string;
  tag: string;
  name: string;
}) {
  return (
    <div className="relative flex w-full cursor-default flex-col items-start gap-[38px] rounded-3xl bg-light-black pt-[23px] pr-[26px] pb-8 pl-8">
      {/* Decorative hover background + corner brackets */}
      <div
        className="absolute right-0 bottom-0 z-0 h-[523px] w-full rounded-3xl bg-cover bg-center"
        style={{ backgroundImage: `url(${img("lkBwYHiEvSZ19iR158xl0dK4ocQ.png")})` }}
      />
      <div className="pointer-events-none absolute -top-[9px] -right-2 -bottom-[17px] -left-[9px]">
        <Corner className="top-0 left-0" d="M 1.837 13 L 1.837 5.465 C 1.837 2.999 3.836 1 6.302 1 L 13.837 1" />
        <Corner className="top-0 right-0" d="M 13 13 L 13 5.465 C 13 2.999 11.001 1 8.535 1 L 1 1" />
        <Corner className="bottom-0 left-0" d="M 1 1 L 1 8.535 C 1 11.001 2.999 13 5.465 13 L 13 13" />
        <Corner className="right-0 bottom-0" d="M 13.837 1 L 13.837 8.535 C 13.837 11.001 11.838 13 9.372 13 L 1.837 13" />
      </div>

      <div className="relative flex w-full items-start justify-between overflow-hidden">
        <div className="flex flex-1 items-start overflow-hidden pt-[9px]">
          <p className="t-p16-lh24-r text-white-70">{title}</p>
        </div>
        <div className="flex items-start gap-2">
          {SOCIAL_LINKS.map((s) => (
            <SocialIcon key={s.key} icon={s.key} href={s.href} size={40} />
          ))}
        </div>
      </div>

      <div className="relative flex w-full items-center justify-center overflow-hidden">
        <div
          className="h-[278px] w-[278px] rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url(${img(image)})` }}
        />
      </div>

      <div className="relative flex w-full flex-col items-start gap-4 overflow-hidden">
        <p className="t-p16-lh24-r w-full text-white-50">{tag}</p>
        <h6 className="t-h6-24 w-full">{name}</h6>
      </div>
    </div>
  );
}
