"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { WordReveal } from "@/components/fx/WordReveal";
import { SOCIAL_LINKS } from "@/data/social";

const ITEMS = [
  ["Home", "/", 0.3],
  ["Studio", "/about-us", 0.3],
  ["Projects", "/project", 0.4],
  ["Industries", "/industries", 0.5],
  ["Locations", "/locations", 0.55],
  ["Blog", "/blog", 0.6],
  ["Contact", "/contact", 0.6],
] as const;

const s200 = (delay: number) => ({ type: "spring" as const, stiffness: 200, damping: 40, mass: 1, delay });

/** Framer "Menu" (drJMU6iQ8): full-screen tablet/phone menu, slides up from y 716 (spring 220/30). */
export function Menu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-20 xl:hidden">
      <motion.div
        className="mx-auto flex h-screen w-full max-w-[1920px] cursor-default flex-col items-center justify-between gap-[100px] overflow-hidden bg-off-white px-6 pt-6 pb-10"
        initial={{ opacity: 0, y: 716 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 30, mass: 1 }}
        onClick={onClose}
      >
        <motion.div
          className="z-[3] flex w-full items-center justify-between overflow-hidden"
          initial={{ y: -160 }}
          animate={{ y: 0 }}
          transition={s200(0.4)}
        >
          <Link href="/" className="block" aria-label="Ativa IT Solutions home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ativaitsolutions-logo.webp" alt="Ativa IT Solutions" className="h-12 w-auto" />
          </Link>
          {/* Framer "Circle Button" (UQsjVxhlh), "close" variant: plus rotated 45° */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="group z-[5] flex h-[50px] w-[50px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] bg-black p-3 transition-colors duration-400 ease-[var(--ease-framer)] hover:bg-white"
          >
            <Plus size={26} className="rotate-45 text-white transition-colors duration-400 group-hover:text-black" />
          </button>
        </motion.div>

        <div className="z-[2] flex w-full flex-col items-start gap-1 overflow-hidden">
          {ITEMS.map(([label, href, d]) => (
            <div key={label} className="flex w-full items-center gap-2.5 overflow-hidden">
              <motion.div className="w-full" initial={{ y: 160 }} animate={{ y: 0 }} transition={s200(d)}>
                <Link href={href} onClick={onClose} className="flex justify-center">
                  <WordReveal as="h3" className="t-h3-64 text-black" trigger="mount" delay={d}>
                    {label}
                  </WordReveal>
                </Link>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div
          className="z-[3] flex w-full flex-col items-center justify-center gap-20"
          initial={{ y: 160 }}
          animate={{ y: 0 }}
          transition={s200(0.4)}
        >
          <div className="z-[1] flex w-full flex-col items-center gap-2.5">
            <p className="t-p12-lh16 text-black">© 2026 Ativa IT Solutions. All Rights Reserved.</p>
            <div className="flex w-full items-center justify-center gap-[22px] overflow-hidden">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noreferrer" className="t-p14-lh20 link-hover text-black">
                  {s.label}
                </a>
              ))}
            </div>
            <a href="mailto:info@ativaitsolutions.com" target="_blank" rel="noreferrer" className="t-p14-lh20 link-underline text-black">
              Email: info@ativaitsolutions.com
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
