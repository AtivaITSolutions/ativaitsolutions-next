"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";

const AWARDS = [
  {
    org: "Rotary Club of Miami Airport",
    short: "Rotary Club",
    year: "2020 - 2021",
    name: "The Rising Star Award",
    image: "/awards/rising-star.webp",
    desc: [
      "Thrilled and honoured to be named the Rotary Rising Star Award winner. Grateful for the support of an incredible community that believes in the power of service and positive change.",
      "Keeping our representatives cheerful and our clients fulfilled with the work are the fundamental keys that have taken this association to a higher level.",
    ],
  },
  {
    org: "Rotary Miami Airport",
    short: "Rotary Miami",
    year: "July 2024",
    name: "Certificate of Achievement",
    image: "/awards/rotary-certificate.webp",
    desc: [
      "This certificate is proudly presented to Disha Thakkar in recognition of her outstanding IT visionary excellence.",
      "Presented by Hema Sharma (Secretary 23-24) and Darshana Jodatti (President 23-24).",
      "Specializing in on-page and off-page SEO, content optimization and data-driven strategies, her team has successfully managed SEO campaigns for diverse industries, delivering measurable results and increased ROI. By staying ahead of industry trends and using the latest tools, they ensure that clients' websites not only rank higher but also keep a competitive edge in their markets, with a passion for analytics and a commitment to long-term results.",
    ],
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
        <p className="t-p16-lh20-m hidden w-full max-w-[170px] flex-1 text-black-60 md:block">{a.short}</p>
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
                className="flex h-[239px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl md:w-[395px]"
                style={{ backgroundColor: "rgba(0,0,0,0.04)" }}
                initial={{ opacity: 0, x: 118 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "tween", ease: ease.framer as unknown as [number, number, number, number], duration: 0.6, delay: 0.2 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.image} alt={a.name} className="h-full w-full object-contain p-3" />
              </motion.div>
              <div className="flex w-full flex-1 flex-col items-start gap-6">
                <div className="flex w-full max-w-[460px] flex-col items-start gap-4">
                  {a.desc.map((line) => (
                    <p key={line} className="t-p16-lh24-r text-black-70">
                      {line}
                    </p>
                  ))}
                </div>
                <div className="flex w-full max-w-[460px] flex-col items-start gap-1 border-t border-black-10 pt-5">
                  <p className="t-p14-lh20-m text-dark-black">{a.org}</p>
                  <p className="t-p14-lh20-m text-black-50">{a.year}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

/** Framer "Awards Section" (ZV_UYyVnD). */
export function Awards() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden px-[15px] pt-[120px] md:px-[30px] md:pt-[150px] xl:px-[60px] xl:pt-[216px] xl:pb-[108px]">
      <div className="flex w-full flex-col items-start gap-[60px] xl:gap-20">
        <Caption>Awards and achievements</Caption>
        <motion.div
          className="flex w-full flex-col items-center gap-3"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ type: "tween", ease: [0.4, 0, 0.2, 1], duration: 0.8, delay: 0.2 }}
        >
          {AWARDS.map((a, k) => (
            <AwardCard key={a.name} a={a} open={open === k} onToggle={() => setOpen(open === k ? null : k)} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
