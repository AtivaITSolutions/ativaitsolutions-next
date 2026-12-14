"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle, MagnifyingGlass } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import type { SellerCategory } from "@/lib/seller-categories";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { PrimaryButton } from "@/components/ui/Buttons";
import { SellerCategoryIcon } from "@/components/ui/SellerCategoryIcon";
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
function Hero({ cat }: { cat: SellerCategory }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col overflow-hidden bg-off-white pt-[150px] pb-[50px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col gap-10">
        {/* breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2">
          <Link href="/seller-categories" className="t-p16-lh20 link-hover">Seller Categories</Link>
          <span className="t-p16-lh20">/</span>
          <span className="t-p16-lh20-sb">{cat.title}</span>
        </nav>

        <div className="flex w-full flex-col gap-12 xl:flex-row xl:items-end xl:justify-between">
          <div className="flex w-full max-w-[980px] flex-col items-start gap-8">
            <span className="flex items-center gap-2 rounded-full bg-dark-black px-4 py-2">
              <SellerCategoryIcon name={cat.icon} size={16} weight="fill" color="var(--color-green)" />
              <span className="t-p14-lh20-m text-white">{cat.kicker}</span>
            </span>
            <h1 className={`t-h2-120 w-full ${cat.heroHeading.length > 34 ? "xl:!text-[72px] xl:!leading-[76px] xl:!tracking-[-2px]" : ""}`}>
              {cat.heroHeading}
            </h1>
            <p className="t-p20-lh30 max-w-[640px] text-black-70">{cat.heroIntro}</p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <PrimaryButton href="/contact">Get Free Account Audit</PrimaryButton>
              <PrimaryButton href="/services" variant="secondary">View Our Services</PrimaryButton>
            </div>
          </div>

          {/* CTA card */}
          <div className="flex w-full flex-col gap-6 rounded-3xl bg-dark-black p-7 md:p-8 xl:max-w-[440px]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-green)]">
              <SellerCategoryIcon name={cat.icon} size={28} className="text-dark-black" />
            </span>
            <p className="t-p20-lh30 text-white">{cat.summary}</p>
            <PrimaryButton href="/contact">Book a Free Call</PrimaryButton>
          </div>
        </div>
      </MountFade>
    </section>
  );
}

/* ---------------------------------------------------------------- Stats band */
function Stats({ cat }: { cat: SellerCategory }) {
  if (!cat.stats.length) return null;
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[40px] md:pt-[50px]">
      <motion.div
        {...inView}
        className="relative grid w-full grid-cols-2 gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-12 md:grid-cols-4 md:px-12 md:py-16 xl:px-[60px]"
      >
        <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]" style={{ background: GREEN }} />
        {cat.stats.map((st) => (
          <div key={st.label} className="relative flex flex-col gap-3 border-t border-white-20 pt-5">
            <h3 className="font-[family-name:var(--font-clash)] text-[40px] leading-[40px] font-semibold tracking-[-1.2px] text-white md:text-[56px] md:leading-[56px]">
              {st.value}
            </h3>
            <p className="t-p16-lh24 text-white-60">{st.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------------------------------------------------------------- Services */
function Services({ cat }: { cat: SellerCategory }) {
  if (!cat.services.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="Our services"
        title={"Everything your " + cat.title + "\nbrand needs to grow"}
        note={`From listings to advertising, we manage every part of your ${cat.title} presence on Amazon and Walmart.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {cat.services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: (i % 3) * 0.08 }}
            className="group flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8"
          >
            <div className="flex flex-col gap-4">
              <div className="flex w-full items-start justify-between">
                <span className="t-p14-lh20-m text-black-50 transition-colors duration-500 group-hover:text-white-50">
                  .{String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black-10 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                  <ArrowUpRight size={18} className="text-dark-black" />
                </span>
              </div>
              <p className="t-p24-lh30 transition-colors duration-500 group-hover:text-white">{s.title}</p>
              <p className="t-p16-lh24-r text-black-70 transition-colors duration-500 group-hover:text-white-60">{s.desc}</p>
            </div>
            {s.bullets.length ? (
              <div className="flex flex-wrap gap-2 border-t border-black-10 pt-6 transition-colors duration-500 group-hover:border-white-20">
                {s.bullets.map((b) => (
                  <span key={b} className="rounded-full border border-black-10 px-3.5 py-1.5 transition-colors duration-500 group-hover:border-white-20">
                    <span className="t-p14-lh20-m text-black-70 transition-colors duration-500 group-hover:text-white-60">{b}</span>
                  </span>
                ))}
              </div>
            ) : null}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Why choose */
function WhyChoose({ cat }: { cat: SellerCategory }) {
  if (!cat.whyChoose.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="Why choose us"
        title={"Built specifically\nfor " + cat.title + " sellers"}
        note={`${cat.title} is competitive and fast-moving. We bring category-specific expertise a generalist agency cannot.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
        {cat.whyChoose.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: (i % 2) * 0.08 }}
            className="flex gap-5 rounded-3xl bg-white p-7 md:p-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black-10">
              <CheckCircle size={22} weight="fill" color={GREEN} />
            </span>
            <div className="flex flex-col gap-2">
              <p className="t-p20-lh30">{f.title}</p>
              <p className="t-p16-lh24-r text-black-70">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */
function Process({ cat }: { cat: SellerCategory }) {
  if (!cat.process.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:gap-16 md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="How it works"
        title={"From onboarding\nto growth"}
        note={`The process we use to take ${cat.title} brands from audit to scale.`}
      />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {cat.process.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.8, delay: (i % 3) * 0.08 }}
            className="flex flex-col gap-5 rounded-3xl bg-white p-7 md:p-8"
          >
            <span className="font-[family-name:var(--font-clash)] text-[40px] leading-none font-semibold text-black-20">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <p className="t-p20-lh30">{p.title}</p>
              <p className="t-p16-lh24-r text-black-70">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Subcategories */
function Subcategories({ cat }: { cat: SellerCategory }) {
  if (!cat.subcategories.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="Subcategories we cover"
        title={"Every " + cat.title + "\nniche, handled"}
        note="Category-specific keyword banks and ad strategies for each niche we manage."
      />
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cat.subcategories.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "tween", ease: REVEAL, duration: 0.7, delay: (i % 3) * 0.05 }}
            className="group flex items-center gap-4 rounded-2xl bg-white p-6 transition-colors duration-500 hover:bg-dark-black"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black-10 transition-colors duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
              <SellerCategoryIcon name={cat.icon} size={18} className="text-dark-black" />
            </span>
            <span className="t-p16-lh24-sb text-dark-black transition-colors duration-500 group-hover:text-white">{name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Keywords */
function Keywords({ cat }: { cat: SellerCategory }) {
  if (!cat.keywords.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-8 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead
        caption="High-volume keywords"
        title={"We rank you where\nbuyers are searching"}
        note={`A sample of the ${cat.title} search terms we target across Amazon and Walmart.`}
      />
      <div className="flex flex-wrap gap-3">
        {cat.keywords.map((k) => (
          <div key={k} className="flex items-center gap-2.5 rounded-[100px] bg-white px-5 py-3">
            <MagnifyingGlass size={16} color={GREEN} weight="bold" />
            <span className="t-p16-lh24 whitespace-nowrap">{k}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Related */
function Related({ related }: { related: SellerCategory[] }) {
  if (!related.length) return null;
  return (
    <section className={`flex w-full max-w-[1920px] flex-col gap-12 pt-[120px] md:pt-[160px] ${pad}`}>
      <SectionHead caption="Explore more" title="Other seller categories" />
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        {related.map((o) => (
          <Link key={o.slug} href={`/seller-categories/${o.slug}`} className="group flex items-center justify-between gap-4 rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black-10 transition-all duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
                <SellerCategoryIcon name={o.icon} size={22} className="text-dark-black" />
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

/* ---------------------------------------------------------------- CTA */
function Cta({ cat }: { cat: SellerCategory }) {
  return (
    <section className="flex w-full max-w-[1920px] px-3 pt-[120px] pb-[60px] md:pt-[160px]">
      <motion.div
        {...inView}
        className="relative flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-dark-black px-6 py-16 md:px-12 md:py-24 xl:flex-row xl:items-end xl:justify-between xl:px-[60px] xl:py-[120px]"
      >
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]" style={{ background: GREEN }} />
        <div className="relative flex max-w-[900px] flex-col gap-6">
          <Caption dot={GREEN} color="var(--color-white)">Let&apos;s talk</Caption>
          <h2 className="t-h3-64 text-white">{cat.cta.heading}</h2>
          <p className="t-p16-lh24-r max-w-[520px] text-white-60">{cat.cta.body}</p>
        </div>
        <div className="relative flex flex-col gap-4 sm:flex-row">
          <PrimaryButton href="/contact">Get Free Account Audit</PrimaryButton>
          <Link href="/services" className="t-p16-lh24-sb flex items-center gap-2 self-center text-white link-hover">
            See our services
            <ArrowUpRight size={18} color="white" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/** /seller-categories/[slug] — single marketplace category landing page. */
export function SellerCategoryDetail({ cat, related }: { cat: SellerCategory; related: SellerCategory[] }) {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero cat={cat} />
      <Stats cat={cat} />
      <Services cat={cat} />
      <WhyChoose cat={cat} />
      <Process cat={cat} />
      <Subcategories cat={cat} />
      <Keywords cat={cat} />
      <Faq items={cat.faqs.map((f) => [f.q, f.a])} caption={`${cat.title} FAQs`} title={"Your questions,\nanswered"} />
      <Related related={related} />
      <Cta cat={cat} />
    </div>
  );
}
