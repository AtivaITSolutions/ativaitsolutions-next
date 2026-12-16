"use client";

// FROZEN SNAPSHOT of the original About section, kept only for the temporary
// /home-1 comparison page: social icons stay 2x2 on every screen and the "Choose
// Plan" button scrolls to the on-page Pricing section. Safe to delete together
// with /home-1.

import { motion } from "motion/react";
import { Globe } from "@phosphor-icons/react";
import { img, ease } from "@/lib/framer";
import { WordReveal } from "@/components/fx/WordReveal";
import { Ticker } from "@/components/fx/Ticker";
import { Counter } from "@/components/fx/Counter";
import { Avatar, Caption, SocialIcon } from "@/components/ui/Bits";
import { SOCIAL_LINKS } from "@/data/social";
import { PricingButton } from "@/components/ui/Buttons";
import { AboutCard } from "@/components/ui/Cards";
import { useBreakpoint } from "@/lib/useBreakpoint";

const AVATARS = [
  "njU9JjL31nw7yOlBv5qla7bTwM.png",
  "KN2C6NlwY6tE3kQEkL6WLq0w.png",
  "oJt9gh1po21MmWlnCMyIsb0Nu8.png",
];
// Client logos live in /public/client-logos — split across two ticker rows.
const LOGOS_TOP = [
  "24x7mail.webp", "360st.webp", "The_Cobbler_Elegance.webp", "ag.webp", "altus.webp",
  "at.webp", "baldr-e1783954550646.webp", "benchmaster-e1784020483604.webp", "cc.webp",
  "cd.webp", "clear-e1783954665374.webp", "da.webp", "dr-alex.webp", "fap.webp",
  "foshion.webp", "geffen.webp", "gps-e1784020452615.webp", "gpw.webp", "gurusonic.webp",
  "health-iq.webp", "hf.webp", "ihu.webp", "jhp.webp", "kss.webp", "kt.webp", "lmj.webp",
];
const LOGOS_BOTTOM = [
  "loveplay-e1784020401594.webp", "maxpro.webp", "mfj.webp", "mg.webp", "mj.webp",
  "mlnt.webp", "mp4l-e1784020350617.webp", "mr-shipper.webp", "mrm.webp", "mt.webp",
  "nritya.webp", "perfect-edu.webp", "pf.webp", "prodiify-logo.webp", "qolorr.webp",
  "rack-bank.webp", "rotary.webp", "rs.webp", "saba-e1783954518976.webp", "tandoor.webp",
  "tc.webp", "toofan.webp", "vc.webp", "wallbees-e1784020522286.webp", "woodcrest-logo.webp",
  "work-for-tech.webp",
];

/**
 * Renders a pre-normalized client logo from /public/client-logos/mono:
 * uniform theme-grey ink on transparent, equal height, auto width (no stretch).
 */
function Logo({ file }: { file: string }) {
  return (
    <div className="flex h-7 shrink-0 items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/client-logos/mono/${file}`}
        alt="Client logo"
        className="h-6 w-auto max-w-[160px] object-contain opacity-80 transition-opacity duration-300 hover:opacity-100"
      />
    </div>
  );
}

/** Framer "About Section" (GYjCQMZzz). */
export function AboutLegacy() {
  const bp = useBreakpoint();
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start gap-20 bg-off-white px-[15px] pt-[120px] md:px-[30px] md:pt-[150px] xl:pt-[216px] xl:pr-[55px] xl:pb-[108px] xl:pl-[60px]">
      <div className="flex w-full flex-col items-start gap-[60px] overflow-hidden">
        {/* Top */}
        <div className="flex w-full flex-col items-start gap-[60px] overflow-clip">
          <Caption>Why choose us</Caption>
          <div className="flex w-full items-start justify-between overflow-clip">
            <WordReveal as="h3" className="t-h3-64 w-full max-w-[656px] flex-1 md:max-w-[470px] xl:max-w-[656px]">
              The Minds Behind the Work
            </WordReveal>
            {/* 2x2 grid of fixed-size icons so they stay perfect circles and never get squeezed by the heading */}
            <div className="grid w-fit shrink-0 grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <SocialIcon key={s.key} icon={s.key} href={s.href} variant="light" size={52} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex w-full flex-col items-start gap-[62px] overflow-hidden xl:flex-row">
          <div
            className="h-[400px] w-full overflow-hidden rounded-3xl bg-cover bg-center md:h-[733px] xl:flex-1"
            style={{ backgroundImage: `url(${img("k3yAY0iuwebCREJjzv1GqFPUE.png")})` }}
          />

          <div className="flex w-full flex-col items-start gap-20 overflow-hidden xl:flex-1">
            <div className="flex w-full flex-col items-start gap-8">
              <WordReveal
                as="h5"
                className="t-h5-sb w-full max-w-[954px] whitespace-pre-wrap"
                stagger={0.02}
              >
                {[
                  { text: "                  At Ativa, we bring together engineers, designers, strategists and marketers " },
                  {
                    text: "to craft bold, thoughtful digital experiences, built with care, shipped with precision, and measured by results.",
                    className: "text-black-50",
                  },
                ]}
              </WordReveal>

              <div className="flex w-full flex-col items-start gap-[30px] border-t border-black-10 pt-5 md:flex-row md:items-center md:justify-between md:gap-0">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex h-6 w-11 items-center justify-center">
                    <Globe size={24} color="var(--color-dim-gray)" weight="light" />
                  </span>
                  <div className="flex flex-col items-start overflow-hidden">
                    <p className="t-p16-lh24">Over 100 Projects</p>
                    <p className="t-p16-lh24">12 Countries Worldwide</p>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  {[...AVATARS, null].map((a, k) => (
                    <motion.div
                      key={k}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0 }}
                      transition={{ type: "spring", duration: 1.5, bounce: 0.2, delay: 0.6 + k * 0.05 }}
                    >
                      {a ? <Avatar src={img(a)} /> : <Avatar count="12" />}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col items-stretch gap-3 overflow-clip md:flex-row">
              {/* Stats card */}
              <motion.div
                className="flex h-[445px] w-full flex-col items-start justify-between gap-[60px] overflow-hidden rounded-3xl bg-white px-4 pt-3.5 pb-[21px] md:h-auto md:flex-1"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ type: "tween", ease: ease.card, duration: 0.7 }}
              >
                <div className="flex w-full flex-col items-start gap-4 overflow-hidden">
                  <Counter
                    as="h3"
                    start={50}
                    end={98}
                    suffix="%"
                    className="font-[family-name:var(--font-clash)] text-[48px] leading-[52px] font-semibold tracking-[-1.44px] text-dark-black"
                  />
                  <p className="t-p14-lh20 w-full text-black-60">Client Retention Rate</p>
                </div>
                {/* Framer "About Ticker" (uJqpEw2Bh) */}
                <div className="flex w-full flex-col items-start gap-5 overflow-hidden">
                  <Ticker speed={50} gap={40} direction="left" fadeWidth={25} className="h-[28.23px] w-full">
                    {LOGOS_TOP.map((file) => (
                      <Logo key={file} file={file} />
                    ))}
                  </Ticker>
                  <Ticker speed={50} gap={40} direction="right" fadeWidth={25} className="h-[30px] w-full">
                    {LOGOS_BOTTOM.map((file) => (
                      <Logo key={file} file={file} />
                    ))}
                  </Ticker>
                </div>
                <PricingButton href="#pricing" variant="tertiary" className="w-full">
                  Choose Plan
                </PricingButton>
              </motion.div>

              {/* Rotating fact card */}
              <motion.div
                key={bp === "phone" ? "p" : "d"}
                className="flex w-full flex-col items-start overflow-hidden rounded-3xl bg-white px-4 pt-3.5 pb-[21px] md:flex-1"
                initial={bp === "phone" ? { opacity: 0, y: -240 } : { opacity: 0, x: -440 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: bp === "phone" ? 0.5 : 0 }}
                transition={{ type: "tween", ease: ease.slideIn, duration: bp === "phone" ? 1.6 : 1.4, delay: 0.3 }}
              >
                <AboutCard />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
