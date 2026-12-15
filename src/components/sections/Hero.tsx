"use client";

import { motion } from "motion/react";
import { img, springPhys } from "@/lib/framer";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { ScrollBar } from "@/components/ui/Bits";
import { Ticker } from "@/components/fx/Ticker";

const TICKER = ["5BkWWZcx7ICi8M3UkURxgYDz4g.png", "CoD8ZLOgtEypqHt3ThK72Xdx4KA.png", "d8GI91RaErMxqKF9oHPy7TpqT8.png"];

/** All hero appear effects share Framer spring stiffness 121 / damping 27 / mass 0.3. */
const s = (delay: number) => springPhys(121, 27, 0.3, delay);

/** Framer "Hero Section" (yN6l8xygU). */
export function Hero() {
  return (
    <section
      id="hero"
      data-nav-dark
      className="relative flex w-full max-w-[1920px] flex-col items-center gap-[60px] overflow-hidden bg-off-white px-[15px] pt-[178px] pb-[60px] md:px-[30px] xl:px-[60px]"
    >
      {/* Background video (optimized, served statically from /public) + 50% black overlay.
          Poster shows instantly; static files support HTTP range requests + caching, so playback is smooth. */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        poster="/ativa-hero.webp?v=1"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/ativa-hero.mp4?v=1" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black-50" />

      <div className="relative flex w-full flex-col items-start overflow-hidden">
        {/* Top: giant wordmark (+ scroll indicator on desktop) */}
        <motion.div
          className="relative flex w-full items-start overflow-hidden"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={s(1.7)}
        >
          <div className="flex flex-1 flex-col items-start gap-[25px] md:gap-[30px] xl:gap-5">
            <div className="flex w-full items-start">
              <h1 className="t-h1-278 whitespace-nowrap">
                Ativa<span className="sr-only"> IT Solutions</span>
              </h1>
            </div>
            <div className="flex items-center gap-[3px] overflow-hidden pl-0.5 md:gap-2 md:pl-0">
              <span className="h-0.5 w-3.5 bg-white md:w-[31px]" />
              <p className="t-p18-clash whitespace-nowrap">DIGITAL GROWTH AGENCY</p>
            </div>
          </div>
          <div className="hidden flex-col items-center gap-3 pt-[45px] xl:flex">
            <div className="flex h-[78px] w-[18px] items-center justify-center overflow-hidden">
              <p className="t-p14-lh18 -rotate-90 whitespace-nowrap">Scroll down</p>
            </div>
            <ScrollBar />
          </div>
        </motion.div>

        {/* Spacer */}
        <div className="h-10 w-full md:h-[150px] xl:h-[182px]" />

        {/* Bottom */}
        <div className="flex w-full flex-col items-start gap-[100px] xl:flex-row xl:gap-[225px]">
          <div className="flex w-full flex-col items-start gap-[100px] px-[15px] md:gap-[60px] md:px-0 xl:max-w-[441px] xl:flex-1 xl:gap-[74px]">
            <motion.p
              className="t-p20-lh28 w-full max-w-[270px] md:max-w-[370px] xl:max-w-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={s(1.5)}
            >
              {"/              We craft futuristic experiences where technology, emotion, and visual storytelling merge into one seamless flow."}
            </motion.p>
            <motion.div
              className="flex w-full flex-wrap items-center gap-3 md:flex-nowrap"
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={s(1.8)}
            >
              <SecondaryButton href="/project">View Our Work</SecondaryButton>
              <PrimaryButton href="/contact">Connect Us</PrimaryButton>
            </motion.div>
          </div>

          <motion.div
            className="flex w-full flex-col items-start overflow-hidden xl:flex-1"
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={s(1.35)}
          >
            {/* Framer "Hero Ticker" (cezu0QCHp) */}
            <Ticker speed={50} gap={12} fadeWidth={60} className="h-[200px] w-full">
              {TICKER.map((id) => (
                <div
                  key={id}
                  className="h-[200px] w-[321px] shrink-0 overflow-hidden rounded-3xl bg-cover bg-center"
                  style={{ backgroundImage: `url(${img(id)})` }}
                />
              ))}
            </Ticker>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
