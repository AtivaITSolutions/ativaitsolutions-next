"use client";

import { motion } from "motion/react";
import { springPhys } from "@/lib/framer";
import { PrimaryButton } from "@/components/ui/Buttons";

/** Framer page "/404" (tabFcvrpL), Main-Template: black card with "Error!". */
export function NotFoundHero() {
  return (
    <section
      id="hero"
      className="relative flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-5 pt-[178px] pb-[60px] md:px-[30px] xl:pr-[145px] xl:pl-[60px]"
    >
      <div className="absolute top-[100px] right-3 bottom-0 left-3 overflow-hidden rounded-3xl bg-black xl:top-auto xl:h-[789px]" />
      <div className="relative flex w-full flex-col items-end gap-[60px] overflow-hidden md:items-start md:gap-[100px] xl:items-end xl:gap-[204px]">
        <motion.h1
          className="t-h1-278 w-full"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springPhys(121, 27, 0.3, 1)}
        >
          Error!
        </motion.h1>
        <motion.div
          className="flex w-full max-w-[441px] flex-col items-end gap-[50px] overflow-hidden md:items-start md:gap-20 xl:gap-[113px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springPhys(121, 27, 0.3, 0.5)}
        >
          <p className="t-p20-lh28 w-full max-w-[441px]">
            {"/              We couldn’t find the page you’re looking after, but you can always head back home page to keep exploring."}
          </p>
          <PrimaryButton href="/">Back To Home Page</PrimaryButton>
        </motion.div>
      </div>
    </section>
  );
}
