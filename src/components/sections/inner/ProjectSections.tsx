"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { ArrowUp, KeyReturn } from "@phosphor-icons/react";
import { img, ease } from "@/lib/framer";
import { projects, PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/data/projects";
import { Counter } from "@/components/fx/Counter";
import { Caption } from "@/components/ui/Bits";
import { ProjectCard } from "@/components/ui/Cards";
import { PricingButton } from "@/components/ui/Buttons";
import { MountFade } from "@/components/sections/inner/PageHero";

type Filter = ProjectCategory | "All";
const FILTERS: Filter[] = ["All", ...PROJECT_CATEGORIES];

/** Category filter pills above the grid (Framer pill styling, monochrome). */
function FilterTabs({ active, onChange }: { active: Filter; onChange: (f: Filter) => void }) {
  return (
    <div className="flex w-full flex-wrap items-center gap-2 md:gap-3">
      {FILTERS.map((f) => {
        const on = f === active;
        return (
          <button
            key={f}
            type="button"
            onClick={() => onChange(f)}
            aria-pressed={on}
            className={`t-p16-lh24-ls0 cursor-pointer rounded-[50px] border px-5 py-3 whitespace-nowrap transition-colors duration-300 ${
              on
                ? "border-dark-black bg-dark-black text-white"
                : "border-black-10 text-pale-gray hover:border-dark-black hover:text-dark-black"
            }`}
          >
            {f}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Renders any number of projects in the template rhythm: repeating blocks of a
 * 2fr/1fr feature row followed by a 3-up row, so the layout scales with the
 * filtered count instead of being fixed to 7 items.
 */
function ProjectRows({ list }: { list: Project[] }) {
  const blocks: Project[][] = [];
  for (let i = 0; i < list.length; i += 5) blocks.push(list.slice(i, i + 5));

  return (
    <div className="flex w-full flex-col items-center gap-3 overflow-hidden">
      {blocks.map((block, bi) => {
        const feature = block.slice(0, 2);
        const triple = block.slice(2, 5);
        return (
          <div key={bi} className="flex w-full flex-col items-center gap-3 overflow-hidden">
            {feature.length > 0 && (
              <div className="flex w-full flex-col items-center gap-3 overflow-hidden md:flex-row">
                <div className="w-full md:flex-1 xl:flex-[2]"><ProjectCard p={feature[0]} /></div>
                {feature[1] && <div className="w-full md:flex-1"><ProjectCard p={feature[1]} /></div>}
              </div>
            )}
            {triple.length > 0 && (
              <div className="grid w-full grid-cols-1 gap-3 overflow-hidden md:grid-cols-2 xl:flex">
                {triple.map((p, i) => (
                  <div key={p.slug} className={`xl:flex-1 ${i === 2 ? "md:col-span-2 xl:col-span-1" : ""}`}>
                    <ProjectCard p={p} />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** /project list: category filter tabs + a grid that scales to the filtered count. */
export function ProjectGrid() {
  const [active, setActive] = useState<Filter>("All");
  const list = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden bg-off-white px-[15px] pt-5 md:px-[30px] md:pt-[108px] xl:px-[60px]">
      <MountFade className="flex w-full flex-col items-start gap-10 overflow-hidden md:gap-14">
        <div className="flex w-full flex-col items-start gap-6 overflow-hidden md:flex-row md:items-center md:justify-between md:gap-10">
          <Caption>Project Showcase</Caption>
          <p className="t-p16-lh24-r whitespace-nowrap text-pale-gray">
            {active === "All" ? "All projects" : active} ({String(list.length).padStart(2, "0")})
          </p>
        </div>

        <FilterTabs active={active} onChange={setActive} />

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="w-full"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "tween", ease: ease.project, duration: 0.4 }}
          >
            {list.length > 0 ? (
              <ProjectRows list={list} />
            ) : (
              <p className="t-p16-lh24-r w-full py-10 text-center text-pale-gray">No projects in this category yet.</p>
            )}
          </motion.div>
        </AnimatePresence>
      </MountFade>
    </section>
  );
}

const pop = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0 },
  transition: { type: "spring" as const, stiffness: 111, damping: 30, mass: 1 },
};

function BigImage({ id, mount = false }: { id: string; mount?: boolean }) {
  return (
    <motion.div
      className="aspect-[2.17] w-full overflow-hidden rounded-3xl bg-cover bg-center xl:aspect-auto xl:h-[654px]"
      style={{ backgroundImage: `url(${img(id)})` }}
      initial={mount ? { opacity: 0, y: 30 } : { opacity: 0 }}
      {...(mount
        ? { animate: { opacity: 1, y: 0 }, transition: { type: "tween", ease: ease.reveal, duration: 1, delay: 0.35 } }
        : { whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.5 }, transition: { type: "spring", duration: 1.2, bounce: 0.1 } })}
    />
  );
}

function ContentBlock({
  caption,
  lead,
  body,
  max,
  pad,
  children,
}: {
  caption: string;
  lead: string;
  body: string;
  max: string;
  pad: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.section
      {...pop}
      className={`flex w-full max-w-[1920px] flex-col items-start gap-[30px] overflow-hidden px-[15px] md:px-[30px] xl:flex-row xl:justify-between xl:gap-0 ${pad}`}
    >
      <Caption>{caption}</Caption>
      <div className={`flex w-full flex-1 flex-col items-start gap-12 overflow-hidden ${max}`}>
        <div className="flex w-full flex-col items-start gap-7 overflow-hidden">
          <h6 className="t-h6-24 w-full text-dark-black">{lead}</h6>
          <p className="t-p16-lh24-r w-full max-w-[650px] text-black-70">{body}</p>
        </div>
        {children}
      </div>
    </motion.section>
  );
}

const counterCls =
  "font-[family-name:var(--font-clash)] text-[48px] leading-[52px] font-semibold tracking-[-1.44px] text-dark-black text-center";

/** /project/[slug] — Framer "project single" detail page (zqJeNWI7J). */
export function ProjectDetail({ p }: { p: Project }) {
  return (
    <div className="flex w-full flex-col items-center gap-[160px]">
      {/* Hero: title + facts */}
      <section className="flex w-full max-w-[1920px] items-center overflow-hidden bg-off-white px-[15px] pt-[178px] pb-[62px] md:px-[30px] xl:pr-[70px] xl:pl-[60px]">
        <MountFade className="flex w-full flex-col items-start overflow-hidden xl:flex-row xl:justify-between">
          <div className="flex w-full max-w-[695px] flex-1 flex-col items-start overflow-hidden">
            <h2 className="t-h2-120 w-full whitespace-pre-wrap">{p.title}</h2>
          </div>
          <div className="flex w-full max-w-[464px] flex-1 flex-col items-start pt-10 md:pt-[70px] xl:pt-[142px]">
            {[
              ["Industry ®", p.industry],
              ["Scope of work", p.scope],
              ["Timeline", p.timeline],
            ].map(([k, v]) => (
              <div key={k} className="flex w-full items-center justify-between overflow-hidden border-b border-black-10 py-5">
                <p className="t-p16-lh24 text-dark-black">{k}</p>
                <p className="t-p16-lh24 text-right text-black-70">{v}</p>
              </div>
            ))}
          </div>
        </MountFade>
      </section>

      <section className="flex w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden px-3 pb-[108px] md:flex-row md:py-[108px]">
        <BigImage id={p.hero} mount />
      </section>

      <ContentBlock caption={p.heading1} lead={p.desc1} body={p.desc2} max="xl:max-w-[680px]" pad="xl:px-[60px]">
        <div className="flex items-center overflow-hidden">
          <div className="h-[49px] w-[138px] overflow-hidden bg-contain bg-left bg-no-repeat" style={{ backgroundImage: `url(${img(p.logo)})` }} />
        </div>
      </ContentBlock>

      <section className="flex w-full max-w-[1920px] flex-col items-center gap-3 overflow-hidden px-3 py-[108px]">
        <BigImage id={p.image2} />
        <BigImage id={p.image3} />
      </section>

      <ContentBlock caption={p.heading2} lead={p.desc3} body={p.desc4} max="xl:max-w-[668px]" pad="xl:pr-[72px] xl:pl-[60px]">
        <div className="flex items-center gap-20 overflow-clip">
          <div className="flex flex-col items-start gap-4 overflow-hidden">
            <Counter as="h3" start={0} end={2.5} prefix="$" suffix="+" className={counterCls} />
            <div className="flex items-center gap-2 overflow-hidden">
              <ArrowUp size={16} color="var(--color-black-50)" weight="light" />
              <p className="t-p16-lh20 text-pale-gray">Revenue generated</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 overflow-hidden">
            <Counter as="h3" start={10} end={98} suffix="%" className={counterCls} />
            <div className="flex items-center gap-2 overflow-hidden">
              <KeyReturn size={16} color="var(--color-black-50)" weight="light" />
              <p className="t-p16-lh20 text-pale-gray">Return on Investment</p>
            </div>
          </div>
        </div>
      </ContentBlock>

      <section className="flex w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden px-3 py-[108px] md:flex-row">
        <BigImage id={p.image4} />
      </section>

      <ContentBlock caption={p.heading3} lead={p.desc5} body={p.desc6} max="xl:max-w-[655px]" pad="relative z-[2] pb-[60px] md:pb-[108px] xl:pr-[85px] xl:pl-[60px]">
        <PricingButton href="https://www.framer.com/@nframe/" variant="tertiary">
          View Live
        </PricingButton>
      </ContentBlock>
    </div>
  );
}
