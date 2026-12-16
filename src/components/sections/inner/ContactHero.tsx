"use client";

import { motion } from "motion/react";
import { asset, springPhys } from "@/lib/framer";
import { ScrollBar } from "@/components/ui/Bits";
import { ContactBody } from "@/components/sections/Contact";

/** /contact hero: video card (inset 12px, radius 24, 70% black), "Say Hi," and the contact form. */
export function ContactHero() {
  return (
    <section
      id="hero"
      data-nav-dark
      className="relative flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-5 pt-[178px] pb-[108px] md:px-[30px] xl:px-[60px]"
    >
      <video
        className="absolute top-3 right-3 bottom-0 left-3 z-0 h-[calc(100%-12px)] w-[calc(100%-24px)] rounded-3xl object-cover"
        src={asset("g12VnEPMeWnFfWqBZ758GwOFcU.mp4")}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute top-3 right-3 bottom-0 left-3 z-0 overflow-hidden rounded-3xl bg-black-70" />

      <div className="relative flex w-full flex-col items-start gap-[100px] overflow-hidden xl:gap-[202px]">
        <motion.div
          className="flex w-full items-center justify-center gap-[30px] overflow-clip"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springPhys(121, 27, 0.3, 1)}
        >
          <div className="flex flex-1 flex-col items-start gap-5">
            <h1 className="t-h1-278 w-full">Say Hi,</h1>
            <div className="flex w-full items-center gap-2 overflow-hidden">
              <span className="h-0.5 w-[31px] bg-white" />
              <p className="t-p18-clash flex-1">DIGITAL GROWTH AGENCY</p>
            </div>
          </div>
          <div className="hidden flex-col items-center gap-3 overflow-hidden pt-[45px] xl:flex">
            <div className="flex h-[78px] w-[18px] items-center justify-center overflow-hidden">
              <p className="t-p14-lh18 -rotate-90 whitespace-nowrap">Scroll down</p>
            </div>
            <ScrollBar />
          </div>
        </motion.div>

        <div className="relative flex w-full flex-col items-center gap-[120px] overflow-hidden rounded-3xl">
          <ContactBody />
        </div>
      </div>
    </section>
  );
}
