"use client";

// FROZEN SNAPSHOT of the original Awards section ("Our achivements"), kept only
// for the temporary /home-1 comparison page. Safe to delete together with /home-1.

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { img, ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";

const AWARDS = [
  {
    org: "Awwwards",
    name: "(01) 3 x Nominated Agency of the year",
    image: "5fpUUVAUfBB1gjG3aVe7fsrNVvo.png",
    desc: "Modern, responsive, and user-friendly websites designed to engage visitors and drive conversions.",
    tags: ["Website design", "Best agency of the year"],
  },
  {
    org: "Dribbble",
    name: "(02) Featured in Dribbble Top Picks 2024",
    image: "99y1qNcL3hbvOjNs2z7519sVH5k.png",
    desc: "Recognized for our bold and minimal design direction that pushes visual storytelling in web and product experiences.",
    tags: ["Visual Identity", "UI Exploration"],
  },
  {
    org: "CSS Design Award",
    name: "(03) Site of the Day x2 — 2023–2024",
    image: "hOYYghFy3d8Kp8pSsEKO9CZ5Rg.png",
    desc: "Awarded twice for sites that merge advanced interaction with performance-first thinking — responsive, fast, and delightful.",
    tags: ["CSS Design Awards", "Interaction Design"],
  },
  {
    org: "The FWA",
    name: "(04) FWA Winner — Digital Innovation 2024",
    image: "hFwLxGR8MSwj7ZzlOQapD5fxyM.png",
    desc: "Honored for building a boundary-pushing digital experience that blends immersive visuals with purposeful functionality",
    tags: ["Innovation", "Creative Tech"],
  },
];

const t04 = { type: "tween" as const, ease: ease.brand as unknown as [number, number, number, number], duration: 0.4 };

/** Framer "Award Card" (ZskFEEHij): accordion row, first one open. */
function AwardCard({ a, open, onToggle }: { a: (typeof AWARDS)[number]; open: boolean; onToggle: () => void }) {
  return (
    <motion.div
      layout
      transition={t04}
      onClick={onToggle}
      className="flex w-full cursor-pointer flex-col items-center overflow-hidden rounded-3xl bg-white px-[15px] py-12 md:px-[30px] xl:px-10"
      style={{ gap: open ? 48 : 0 }}
    >
      <motion.div layout="position" className="flex w-full items-center gap-3">
        <p className="t-p16-lh20-m hidden w-full max-w-[170px] flex-1 text-black-60 md:block">{a.org}</p>
        <motion.h6
          className="t-h6-24 flex-1 text-dark-black"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: "spring", duration: 1.2, bounce: 0.1 }}
        >
          {a.name}
        </motion.h6>
        <span className="flex items-center justify-center gap-2.5">
          {open ? <Minus size={24} color="var(--color-dark-black)" /> : <Plus size={24} color="var(--color-dark-black)" />}
        </span>
      </motion.div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={t04}
            className="w-full overflow-hidden"
          >
            <div className="flex w-full flex-col items-start gap-[49px] xl:flex-row xl:pl-[182px]">
              <motion.div
                className="h-[239px] w-full shrink-0 rounded-xl bg-cover bg-center md:w-[395px]"
                style={{ backgroundImage: `url(${img(a.image)})` }}
                initial={{ opacity: 0, x: 118 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "tween", ease: ease.framer as unknown as [number, number, number, number], duration: 0.6, delay: 0.2 }}
              />
              <div className="flex w-full flex-1 flex-col items-start gap-8">
                <p className="t-p16-lh24-r w-full max-w-[431px] text-black-70">{a.desc}</p>
                <motion.div
                  className="flex w-full flex-wrap items-center gap-2 overflow-hidden md:flex-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ type: "tween", ease: ease.framer as unknown as [number, number, number, number], duration: 0.6, delay: 0.4 }}
                >
                  {a.tags.map((t) => (
                    <span key={t} className="flex items-center justify-center rounded-[100px] border border-black-10 p-4">
                      <span className="t-p14-lh20-m text-black-70">{t}</span>
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

/** Framer "Awards Section" (ZV_UYyVnD). */
export function AwardsLegacy() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden px-[15px] pt-[120px] md:px-[30px] md:pt-[150px] xl:px-[60px] xl:pt-[216px] xl:pb-[108px]">
      <div className="flex w-full flex-col items-start gap-[60px] xl:gap-20">
        <Caption>Our achivements</Caption>
        <motion.div
          className="flex w-full flex-col items-center gap-3"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: "tween", ease: [0.4, 0, 0.2, 1], duration: 0.8, delay: 0.2 }}
        >
          {AWARDS.map((a, k) => (
            <AwardCard key={a.org} a={a} open={open === k} onToggle={() => setOpen(open === k ? null : k)} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
