"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle, MapPin } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { heroSrc, type Location } from "@/lib/locations";
import { WordReveal } from "@/components/fx/WordReveal";
import { Ticker } from "@/components/fx/Ticker";
import { Caption } from "@/components/ui/Bits";
import { PrimaryButton } from "@/components/ui/Buttons";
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
function Hero({ l }: { l: Location }) {
  const place = `${l.city}${l.stateCode ? `, ${l.stateCode}` : ""}`;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[50px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col gap-10">
        {/* breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2">
          <Link href="/locations" className="t-p16-lh20 link-hover">
            Locations
          </Link>
          <span className="t-p16-lh20">/</span>
          <span className="t-p16-lh20">{l.state}</span>
          <span className="t-p16-lh20">/</span>
          <span className="t-p16-lh20-sb">{l.city}</span>
        </nav>

        <div className="flex w-full flex-col gap-12 xl:flex-row xl:items-end xl:justify-between">
          <div className="flex w-full max-w-[980px] flex-col items-start gap-8">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 rounded-full bg-dark-black px-4 py-1.5">
                <MapPin size={15} weight="fill" color="var(--color-green)" />
                <span className="t-p14-lh20-m text-white">{place}</span>
              </span>
              <span className="h-px w-10 bg-black-20" />
              <Caption dot={GREEN}>{l.service}</Caption>
            </div>
            <h1 className={`t-h2-120 w-full ${l.title.length > 24 ? "xl:!text-[88px] xl:!leading-[88px] xl:!tracking-[-2.6px]" : ""}`}>
              {l.title}
            </h1>
            <p className="t-p20-lh30 max-w-[620px] text-black-70">{l.tagline}</p>
            <div className="flex flex-wrap items-center gap-2">
              {l.tags.map((t) => (
                <span key={t} className="rounded-[126px] border border-black-10 bg-white px-5 py-2">
                  <span className="t-p14-lh25 text-black-70">{t}</span>
                </span>
              ))}
            </div>
          </div>

          {/* facts card */}
          <div className="flex w-full flex-col rounded-3xl bg-white p-6 md:p-8 xl:max-w-[440px]">
            {l.facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-center justify-between gap-6 py-5 ${i < l.facts.length - 1 ? "border-b border-black-10" : ""}`}
              >
                <p className="t-p16-lh24 text-dark-black">{f.label}</p>
                <p className="t-p16-lh24 text-right text-black-70">{f.value}</p>
              </div>
            ))}
            <div className="pt-6">
              <PrimaryButton href="/contact" variant="secondary">
                Get a Free Quote
              </PrimaryButton>
            </div>
          </div>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Hero image */
function HeroImage({ l }: { l: Location }) {
  return (
    <section className="relative flex w-full max-w-[1920px] px-3">
      <motion.div
        className="relative h-[320px] w-full overflow-hidden rounded-3xl md:h-[480px] xl:h-[680px]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", ease: REVEAL, duration: 1, delay: 0.45 }}
      >
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroSrc(l.image)})` }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ type: "tween", ease: REVEAL, duration: 1.8, delay: 0.45 }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute right-4 bottom-4 left-4 flex w-fit items-center gap-3 rounded-[100px] md:right-auto border border-white-20 bg-white-10 px-5 py-3 backdrop-blur-md md:bottom-8 md:left-8">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70" style={{ background: GREEN }} />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: GREEN }} />
          </span>
          <span className="t-p16-lh24-sb !text-[14px] md:!text-[16px]">Serving {l.city} &amp; nearby areas</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Overview */
function Overview({ l }: { l: Location }) {
  return (
    <motion.section {...inView} className={`flex w-full max-w-[1920px] flex-col gap-8 py-[90px] md:py-[120px] xl:flex-row xl:items-start xl:justify-between xl:py-[160px] ${pad}`}>
      <Caption dot={GREEN} className="xl:pt-4">Overview</Caption>
      <div className="flex w-full max-w-[860px] flex-col gap-8">
        <p className="font-[family-name:var(--font-inter)] text-[26px] leading-[34px] font-medium tracking-[-0.8px] text-dark-black md:text-[36px] md:leading-[46px] xl:text-[44px] xl:leading-[56px]">
          {l.overview.lead}
        </p>
        <p className="t-p16-lh24-r max-w-[620px] text-black-70">{l.overview.body}</p>
      </div>
    </motion.section>
  );
}

/* ---------------------------------------------------------------- Features */
function Features({ l }: { l: Location }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 md:gap-16 ${pad}`}>
      <SectionHead
        caption="What's included"
        title={"Everything you\nneed to win locally"}
        note={`A complete ${l.service.toLowerCase()} service for ${l.city}: strategy, craft and reporting under one roof.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {l.features.map((f, i) => (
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
function Stats({ l }: { l: Location }) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col gap-14 overflow-hidden rounded-3xl bg-dark-black px-6 py-14 md:px-12 md:py-20 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[100px]"
      >
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full opacity-25 blur-[120px]" style={{ background: GREEN }} />
        <div className="relative flex max-w-[560px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">
            Proven results
          </Caption>
          <h2 className="t-h3-64 text-white">Growth {l.city} businesses can measure.</h2>
        </div>
        <div className="relative grid w-full grid-cols-1 gap-10 md:grid-cols-3 xl:max-w-[820px]">
          {l.stats.map((st) => (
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

/* ---------------------------------------------------------------- Areas served */
function Areas({ l }: { l: Location }) {
  if (!l.areasServed.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="Areas we cover"
        title={`In and around\n${l.city}`}
        note={`Local pages, citations and Google Business Profile optimisation for every area you serve near ${l.city}.`}
      />
      <div className="flex w-full flex-wrap gap-3">
        {l.areasServed.map((area, i) => (
          <motion.span
            key={area}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.6, delay: (i % 6) * 0.05 }}
            className="group flex items-center gap-3 rounded-[100px] border border-black-10 bg-white px-6 py-4 transition-colors duration-400 hover:border-transparent hover:bg-dark-black"
          >
            <MapPin size={18} weight="fill" color={GREEN} />
            <span className="t-p16-lh24 !text-dark-black transition-colors duration-400 group-hover:!text-white">{area}</span>
          </motion.span>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */
function Process({ l }: { l: Location }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] xl:flex-row xl:justify-between xl:gap-20 ${pad}`}>
      <div className="flex flex-col gap-5 xl:sticky xl:top-32 xl:h-fit xl:max-w-[440px]">
        <SectionHead caption="How we work" title={"A clear path\nto the Map Pack"} />
        <p className="t-p16-lh24-r text-black-70">
          No guesswork, no black boxes. You always know what is happening in {l.city} and what comes next.
        </p>
      </div>
      <div className="flex w-full flex-col xl:max-w-[860px]">
        {l.process.map((st, i) => (
          <motion.div
            key={st.title}
            {...inView}
            className="group flex w-full flex-col gap-4 border-t border-black-10 py-8 last:border-b md:flex-row md:items-start md:gap-10 md:py-10"
          >
            <span className="font-[family-name:var(--font-clash)] text-[48px] leading-[48px] font-semibold tracking-[-1.4px] text-black-20 transition-colors duration-500 group-hover:text-dark-black md:w-[120px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-1 flex-col gap-3">
              <p className="t-p24-lh30">{st.title}</p>
              <p className="t-p16-lh24-r max-w-[520px] text-black-70">{st.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Nearby locations */
function Nearby({ nearby }: { nearby: Location[] }) {
  if (!nearby.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead caption="Explore more" title="Nearby locations" />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {nearby.map((o) => (
          <Link key={o.slug} href={`/locations/${o.slug}`} className="group flex flex-col gap-2 rounded-3xl bg-white p-3">
            <div className="h-[240px] w-full overflow-hidden rounded-2xl">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-[1200ms] ease-[var(--ease-framer)] group-hover:scale-110"
                style={{ backgroundImage: `url(${heroSrc(o.image)})` }}
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div className="flex flex-col gap-1">
                <p className="t-p20-lh36">{o.city}</p>
                <span className="t-p14-lh20 text-black-50">{o.state}</span>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark-black transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} color="white" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Tools / trust marquee */
const TRUST = ["Google Business Profile", "Google Maps", "BrightLocal", "Google Search Console", "Local Citations", "Google Analytics 4", "CallRail"];
function Trust() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col gap-10 pt-[120px] md:pt-[160px]">
      <div className={pad}>
        <Caption dot={GREEN}>Platforms &amp; tools we use</Caption>
      </div>
      <Ticker speed={40} gap={12}>
        {[...TRUST, ...TRUST].map((t, i) => (
          <div key={`${t}-${i}`} className="flex items-center gap-3 rounded-[100px] bg-white px-7 py-5">
            <CheckCircle size={22} weight="fill" color={GREEN} />
            <span className="t-p20-lh36 whitespace-nowrap">{t}</span>
          </div>
        ))}
      </Ticker>
    </section>
  );
}

/* ---------------------------------------------------------------- CTA */
function Cta({ l }: { l: Location }) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] pb-[60px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-16 md:px-12 md:py-24 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[120px]"
      >
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]" style={{ background: GREEN }} />
        <div className="relative flex max-w-[900px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">
            Let&apos;s talk
          </Caption>
          <h2 className="t-h3-64 text-white">
            Ready to grow your business in <span style={{ color: GREEN }}>{l.city}</span>?
          </h2>
          <p className="t-p16-lh24-r max-w-[520px] text-white-60">
            Tell us about your goals and we&apos;ll come back within one business day with a plan to rank you across {l.city} and nearby.
          </p>
        </div>
        <div className="relative flex flex-col gap-4 sm:flex-row">
          <PrimaryButton href="/contact">Get a Free Quote</PrimaryButton>
          <Link href={`/services/${l.serviceSlug}`} className="t-p16-lh24-sb flex items-center gap-2 self-center text-white link-hover">
            See the full service
            <ArrowUpRight size={18} color="white" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/** /locations/[slug] — single location landing page. */
export function LocationDetail({ l, nearby }: { l: Location; nearby: Location[] }) {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero l={l} />
      <HeroImage l={l} />
      <Overview l={l} />
      <Features l={l} />
      <Stats l={l} />
      <Areas l={l} />
      <Process l={l} />
      <Trust />
      <Faq items={l.faqs.map((f) => [f.q, f.a])} caption={`${l.city} FAQs`} />
      <Nearby nearby={nearby} />
      <Cta l={l} />
    </div>
  );
}
