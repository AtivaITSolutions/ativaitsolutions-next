"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { heroSrc, type Industry } from "@/lib/industries";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { PrimaryButton } from "@/components/ui/Buttons";
import { IndustryIcon } from "@/components/ui/IndustryIcon";
import { MountFade } from "@/components/sections/inner/PageHero";
import { Faq } from "@/components/sections/Faq";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];
const pad = "px-[15px] md:px-[30px] xl:px-[60px]";

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.9 },
};

function SectionHead({ caption, title, note, dark = false }: { caption: string; title: string; note?: string; dark?: boolean }) {
  return (
    <div className="flex w-full flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col items-start gap-5 md:gap-8">
        <Caption dot={GREEN} color={dark ? "var(--color-white)" : "var(--color-dark-black)"}>
          {caption}
        </Caption>
        <WordReveal as="h2" className={`t-h3-64 whitespace-pre-wrap ${dark ? "text-white" : ""}`}>
          {title}
        </WordReveal>
      </div>
      {note ? <p className={`t-p16-lh24-r max-w-[360px] ${dark ? "text-white-60" : "text-black-70"}`}>{note}</p> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- Hero */
function Hero({ ind }: { ind: Industry }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[50px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col gap-10">
        {/* breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2">
          <Link href="/industries" className="t-p16-lh20 link-hover">Industries</Link>
          {ind.parentPath && ind.parentTitle ? (
            <>
              <span className="t-p16-lh20">/</span>
              <Link href={`/industries/${ind.parentPath}`} className="t-p16-lh20 link-hover">{ind.parentTitle}</Link>
            </>
          ) : null}
          <span className="t-p16-lh20">/</span>
          <span className="t-p16-lh20-sb">{ind.title}</span>
        </nav>

        <div className="flex w-full flex-col gap-12 xl:flex-row xl:items-end xl:justify-between">
          <div className="flex w-full max-w-[980px] flex-col items-start gap-8">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 rounded-full bg-dark-black px-4 py-2">
                <IndustryIcon name={ind.icon} size={16} weight="fill" color="var(--color-green)" />
                <span className="t-p14-lh20-m text-white">Industry</span>
              </span>
              {ind.parentTitle ? (
                <>
                  <span className="h-px w-10 bg-black-20" />
                  <Caption dot={GREEN}>{ind.parentTitle}</Caption>
                </>
              ) : null}
            </div>
            <h1 className={`t-h2-120 w-full ${ind.title.length > 24 ? "xl:!text-[88px] xl:!leading-[88px] xl:!tracking-[-2.6px]" : ""}`}>
              {ind.title}
            </h1>
            <p className="t-p20-lh30 max-w-[620px] text-black-70">{ind.tagline}</p>
            <div className="flex flex-wrap items-center gap-2">
              {ind.tags.map((t) => (
                <span key={t} className="rounded-[126px] border border-black-10 bg-white px-5 py-2">
                  <span className="t-p14-lh25 text-black-70">{t}</span>
                </span>
              ))}
            </div>
          </div>

          {/* CTA card */}
          <div className="flex w-full flex-col gap-6 rounded-3xl bg-dark-black p-7 md:p-8 xl:max-w-[440px]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-green)]">
              <IndustryIcon name={ind.icon} size={28} className="text-dark-black" />
            </span>
            <p className="t-p20-lh30 text-white">{ind.summary}</p>
            <PrimaryButton href="/contact">Get a Free Quote</PrimaryButton>
          </div>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Hero image */
function HeroImage({ ind }: { ind: Industry }) {
  return (
    <section className="relative flex w-full max-w-[1920px] px-3">
      <motion.div
        className="relative h-[320px] w-full overflow-hidden rounded-3xl md:h-[480px] xl:h-[620px]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", ease: REVEAL, duration: 1, delay: 0.45 }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroSrc(ind.image)})` }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ type: "tween", ease: REVEAL, duration: 1.8, delay: 0.45 }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute right-4 bottom-4 left-4 flex w-fit items-center gap-3 rounded-[100px] border border-white-20 bg-white-10 px-5 py-3 backdrop-blur-md md:right-auto md:bottom-8 md:left-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: GREEN }} />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: GREEN }} />
          </span>
          <span className="t-p16-lh24-sb !text-[14px] md:!text-[16px]">Specialists in {ind.title}</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Overview */
function Overview({ ind }: { ind: Industry }) {
  return (
    <motion.section {...inView} className={`flex w-full max-w-[1920px] flex-col gap-8 py-[90px] md:py-[120px] xl:flex-row xl:items-start xl:justify-between xl:py-[160px] ${pad}`}>
      <Caption dot={GREEN} className="xl:pt-4">Overview</Caption>
      <div className="flex w-full max-w-[860px] flex-col gap-8">
        <p className="font-[family-name:var(--font-inter)] text-[26px] leading-[34px] font-medium tracking-[-0.8px] text-dark-black md:text-[36px] md:leading-[46px] xl:text-[44px] xl:leading-[56px]">
          {ind.overview.lead}
        </p>
        <p className="t-p16-lh24-r max-w-[620px] text-black-70">{ind.overview.body}</p>
      </div>
    </motion.section>
  );
}

/* ---------------------------------------------------------------- Challenges */
function Challenges({ ind }: { ind: Industry }) {
  if (!ind.challenges.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pb-[120px] md:gap-16 md:pb-[160px] ${pad}`}>
      <SectionHead
        caption="Challenges we solve"
        title={"The problems holding\n" + ind.title + " brands back"}
        note={`We know the hurdles ${ind.title} teams face, and we build marketing specifically to clear them.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
        {ind.challenges.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: (i % 2) * 0.08 }}
            className="flex gap-5 rounded-3xl bg-white p-7 md:p-8"
          >
            <span className="font-[family-name:var(--font-clash)] text-[28px] leading-none font-semibold text-black-20">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <p className="t-p20-lh30">{c.title}</p>
              <p className="t-p16-lh24-r text-black-70">{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Capabilities */
function Capabilities({ ind }: { ind: Industry }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 md:gap-16 ${pad}`}>
      <SectionHead
        caption="What we deliver"
        title={"A complete growth\nengine for " + ind.title}
        note={`Strategy, execution and reporting under one roof, tuned to the ${ind.title} market.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {ind.capabilities.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: (i % 3) * 0.08 }}
            className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8"
          >
            <div className="flex w-full items-start justify-between">
              <span className="t-p14-lh20-m text-black-50 transition-colors duration-500 group-hover:text-white-50">
                .{String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black-10 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                <ArrowUpRight size={18} className="text-dark-black" />
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <p className="t-p24-lh30 transition-colors duration-500 group-hover:text-white">{f.title}</p>
              <p className="t-p16-lh24-r text-black-70 transition-colors duration-500 group-hover:text-white-60">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Stats (dark band) */
function Stats({ ind }: { ind: Industry }) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col gap-14 overflow-hidden rounded-3xl bg-dark-black px-6 py-14 md:px-12 md:py-20 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[100px]"
      >
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full opacity-25 blur-[120px]" style={{ background: GREEN }} />
        <div className="relative flex max-w-[560px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">Proven results</Caption>
          <h2 className="t-h3-64 text-white">Growth {ind.title} brands can measure.</h2>
        </div>
        <div className="relative grid w-full grid-cols-1 gap-10 md:grid-cols-3 xl:max-w-[820px]">
          {ind.stats.map((st) => (
            <div key={st.label} className="flex flex-col gap-4 border-t border-white-20 pt-6">
              <h3 className="font-[family-name:var(--font-clash)] text-[56px] leading-[56px] font-semibold tracking-[-1.6px] text-white xl:text-[72px] xl:leading-[72px]">
                {st.value}
              </h3>
              <p className="t-p16-lh24 text-white-60">{st.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Sub-industries */
function SubIndustries({ ind }: { ind: Industry }) {
  if (!ind.children.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="Explore the sector"
        title={ind.title + " sub-industries"}
        note={`Dedicated pages for the specialist areas within ${ind.title}.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {ind.children.map((c) => (
          <Link
            key={c.path}
            href={`/industries/${c.path}`}
            className="group flex items-center justify-between gap-4 rounded-2xl bg-white p-6 transition-colors duration-500 hover:bg-dark-black"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black-10 transition-colors duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                <IndustryIcon name={c.icon} size={20} className="text-dark-black" />
              </span>
              <div className="flex flex-col gap-1">
                <p className="t-p20-lh36 !leading-tight transition-colors duration-500 group-hover:text-white">{c.title}</p>
                <span className="t-p14-lh20 text-black-50 transition-colors duration-500 group-hover:text-white-60">{c.summary}</span>
              </div>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-off-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white">
              <ArrowUpRight size={16} className="text-dark-black" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Related */
function Related({ related }: { related: Industry[] }) {
  if (!related.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead caption="Explore more" title="Other industries" />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {related.map((o) => (
          <Link key={o.path} href={`/industries/${o.path}`} className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black-10 transition-all duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                <IndustryIcon name={o.icon} size={22} className="text-dark-black" />
              </span>
              <p className="t-p20-lh36 !leading-tight transition-colors duration-500 group-hover:text-white">{o.title}</p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark-black transition-transform duration-500 group-hover:rotate-45 group-hover:bg-[var(--color-green)]">
              <ArrowUpRight size={18} color="white" className="group-hover:!text-dark-black" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Trust marquee (static row) */
const TRUST = ["Industry Research", "Google Ads", "SEO", "Content Strategy", "Conversion Design", "Analytics 4", "Marketing Automation"];
function Trust() {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-8 pt-[120px] md:pt-[160px] ${pad}`}>
      <Caption dot={GREEN}>How we drive growth</Caption>
      <div className="flex flex-wrap gap-3">
        {TRUST.map((t) => (
          <div key={t} className="flex items-center gap-3 rounded-[100px] bg-white px-6 py-4">
            <CheckCircle size={20} weight="fill" color={GREEN} />
            <span className="t-p16-lh24 whitespace-nowrap">{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- CTA */
function Cta({ ind }: { ind: Industry }) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] pb-[60px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-16 md:px-12 md:py-24 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[120px]"
      >
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]" style={{ background: GREEN }} />
        <div className="relative flex max-w-[900px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">Let&apos;s talk</Caption>
          <h2 className="t-h3-64 text-white">
            Ready to grow your <span style={{ color: GREEN }}>{ind.title}</span> brand?
          </h2>
          <p className="t-p16-lh24-r max-w-[520px] text-white-60">
            Tell us about your goals and we&apos;ll come back within one business day with a plan built for the {ind.title} market.
          </p>
        </div>
        <div className="relative flex flex-col gap-4 sm:flex-row">
          <PrimaryButton href="/contact">Get a Free Quote</PrimaryButton>
          <Link href="/services" className="t-p16-lh24-sb flex items-center gap-2 self-center text-white link-hover">
            See our services
            <ArrowUpRight size={18} color="white" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/** /industries/[slug] (+ /[slug]/[child]) — single industry landing page. */
export function IndustryDetail({ ind, related }: { ind: Industry; related: Industry[] }) {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero ind={ind} />
      <HeroImage ind={ind} />
      <Overview ind={ind} />
      <Challenges ind={ind} />
      <Capabilities ind={ind} />
      <Stats ind={ind} />
      <SubIndustries ind={ind} />
      <Trust />
      <Faq items={ind.faqs.map((f) => [f.q, f.a])} caption={`${ind.title} FAQs`} title={"Your questions,\nanswered"} />
      <Related related={related} />
      <Cta ind={ind} />
    </div>
  );
}
