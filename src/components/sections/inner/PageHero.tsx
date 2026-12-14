"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/framer";
import { ScrollBar } from "@/components/ui/Bits";

/**
 * Inner-page hero (Studio, Services, Project, Blog…): giant H1 + "DIGITAL GROWTH AGENCY" line,
 * scroll indicator on desktop. Fades up 30px (tween 1s, delay 0.25s) on load.
 */
export function PageHero({ title, light = false }: { title: string; light?: boolean }) {
  const ink = light ? "var(--color-white)" : "var(--color-black)";
  return (
    <section
      id="hero"
      className="relative flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-[15px] pt-[178px] pb-[60px] md:flex-row md:px-[30px] xl:px-[60px]"
    >
      <motion.div
        className="flex w-full items-start overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", ease: ease.reveal, duration: 1, delay: 0.25 }}
      >
        <div className="flex flex-1 flex-col items-start gap-5">
          <h1 className="t-h1-278 w-full" style={{ color: ink }}>
            {title}
          </h1>
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="h-0.5 w-[31px]" style={{ background: ink }} />
            <p className="t-p18-clash whitespace-nowrap" style={{ color: ink }}>
              DIGITAL GROWTH AGENCY
            </p>
          </div>
        </div>
        <div className="hidden flex-col items-center gap-3 overflow-hidden pt-[45px] xl:flex">
          <div className="flex h-[78px] w-[18px] items-center justify-center overflow-hidden">
            <p className="t-p14-lh18 -rotate-90 whitespace-nowrap text-black-60">Scroll down</p>
          </div>
          <ScrollBar track="var(--color-black-20)" bar="var(--color-dark-black)" />
        </div>
      </motion.div>
    </section>
  );
}

/** Wrapper for the second section's mount fade (tween 1s, delay 0.35s). */
export function MountFade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "tween", ease: ease.reveal, duration: 1, delay: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
