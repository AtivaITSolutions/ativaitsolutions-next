"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ease } from "@/lib/framer";
import type { SellerCategory } from "@/lib/seller-categories";
import { Caption } from "@/components/ui/Bits";
import { SellerCategoryIcon } from "@/components/ui/SellerCategoryIcon";
import { MountFade } from "@/components/sections/inner/PageHero";

const GREEN = "var(--color-green)";
const REVEAL = ease.reveal as unknown as [number, number, number, number];
const pad = "px-[15px] md:px-[30px] xl:px-[60px]";

const inView = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "tween" as const, ease: REVEAL, duration: 0.8 },
};

function Hero({ count }: { count: number }) {
  return (
    <section className={`flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white pt-[150px] pb-[70px] md:pt-[178px] ${pad}`}>
      <MountFade className="flex w-full flex-col items-center gap-6 text-center">
        <Caption dot={GREEN}>Seller categories</Caption>
        <h1 className="t-h2-120 w-full max-w-[1100px] text-center">Marketplace services by category</h1>
        <p className="t-p20-lh30 max-w-[660px] text-black-70">
          Specialist Amazon and Walmart management tuned to your product category. Explore {count} seller
          categories and see how Ativa grows brands like yours with listings, advertising and full account management.
        </p>
      </MountFade>
    </section>
  );
}

function Card({ cat, i }: { cat: SellerCategory; i: number }) {
  return (
    <motion.div
      {...inView}
      transition={{ type: "tween", ease: REVEAL, duration: 0.7, delay: (i % 3) * 0.06 }}
      className="group flex h-full flex-col justify-between gap-8 rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-dark-black md:p-8"
    >
      <Link href={`/seller-categories/${cat.slug}`} className="flex flex-col gap-6">
        <div className="flex w-full items-start justify-between">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black-10 transition-all duration-500 group-hover:border-transparent group-hover:bg-[var(--color-green)]">
            <SellerCategoryIcon name={cat.icon} size={26} className="text-dark-black" />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-off-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-white">
            <ArrowUpRight size={18} className="text-dark-black" />
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <p className="t-p24-lh30 transition-colors duration-500 group-hover:text-white">{cat.title}</p>
          <p className="t-p16-lh24-r text-black-70 transition-colors duration-500 group-hover:text-white-60">{cat.summary}</p>
        </div>
      </Link>

      {cat.subcategories.length > 0 ? (
        <div className="flex flex-wrap gap-2 border-t border-black-10 pt-6 transition-colors duration-500 group-hover:border-white-20">
          {cat.subcategories.slice(0, 4).map((s) => (
            <span key={s} className="rounded-full border border-black-10 px-4 py-1.5 transition-colors duration-500 group-hover:border-white-20">
              <span className="t-p14-lh20-m text-black-70 transition-colors duration-500 group-hover:text-white-60">{s}</span>
            </span>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}

/** /seller-categories — grid of all marketplace seller categories. */
export function SellerCategoryDirectory({ categories }: { categories: SellerCategory[] }) {
  return (
    <div className="flex w-full flex-col items-center">
      <Hero count={categories.length} />
      <section className={`flex w-full max-w-[1920px] flex-col gap-12 pb-[120px] md:gap-16 md:pb-[160px] ${pad}`}>
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((cat, i) => (
            <Card key={cat.slug} cat={cat} i={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
