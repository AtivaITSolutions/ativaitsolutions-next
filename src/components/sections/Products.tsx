"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { WordReveal } from "@/components/fx/WordReveal";
import { Caption } from "@/components/ui/Bits";
import { PRODUCTS, type Product } from "@/data/products";

/** External CTA pill (white pill / dark circle) that opens in a new tab. */
function ProductCTA({ href, children }: { href: string; children: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="group relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-[50px] bg-white py-1 pr-1 pl-5"
    >
      <motion.span
        className="absolute top-1/2 right-1 h-10 -translate-y-1/2 rounded-[35px] bg-dark-black"
        variants={{ rest: { width: 40 }, hover: { width: "95%" } }}
        transition={{ type: "spring", duration: 0.7, bounce: 0.15 }}
      />
      <span className="relative z-[1] block h-6 overflow-hidden">
        <motion.span
          className="flex flex-col items-center gap-[5px]"
          variants={{ rest: { y: 0 }, hover: { y: -29 } }}
          transition={{ type: "spring", duration: 0.7, bounce: 0.15 }}
        >
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden={i === 1}
              className="t-p16-lh24-sb block whitespace-nowrap"
              variants={{ rest: { color: "var(--color-dark-black)" }, hover: { color: "var(--color-white)" } }}
              transition={{ type: "spring", duration: 0.7, bounce: 0.15 }}
            >
              {children}
            </motion.span>
          ))}
        </motion.span>
      </span>
      <span className="relative z-[1] flex items-center justify-center p-2.5">
        <span className="flex h-5 w-5 items-center justify-center overflow-hidden">
          <ArrowUpRight size={20} color="var(--color-white)" weight="regular" />
        </span>
      </span>
    </motion.a>
  );
}

/** A single product showcase panel: product copy on the left, image on the right. */
function ProductPanel({ p }: { p: Product }) {
  return (
    <div className="relative grid w-full grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl bg-light-black p-6 md:p-10 xl:grid-cols-2 xl:gap-14 xl:p-14">
      {/* Left: product info */}
      <div className="flex flex-col items-start gap-6">
        <span className="t-p14-lh18 rounded-full border border-white-20 px-4 py-2 text-white-70">
          {p.category}
        </span>
        <h3 className="font-[family-name:var(--font-clash)] text-[40px] leading-[42px] font-semibold tracking-[-1.2px] text-white md:text-[56px] md:leading-[56px]">
          {p.name}
        </h3>
        <p className="t-p20-lh36 text-white-70">{p.tagline}</p>
        <p className="t-p16-lh24-r max-w-[480px] text-white-50">{p.description}</p>
        <div className="mt-2">
          <ProductCTA href={p.href}>{p.cta}</ProductCTA>
        </div>
      </div>

      {/* Right: image (contained, framed) */}
      <div className="relative flex w-full items-center justify-center">
        {/* Accent glow */}
        <div
          className="pointer-events-none absolute h-[70%] w-[80%] rounded-full opacity-25 blur-[90px]"
          style={{ background: p.accent }}
        />
        <div className="pointer-events-none absolute h-[50%] w-[50%] rounded-full bg-green opacity-10 blur-[80px]" />
        <motion.div
          className="relative w-full overflow-hidden rounded-2xl border border-white-10 shadow-2xl shadow-black/40"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", duration: 0.9, bounce: 0.15 }}
        >
          <Image
            src={p.image}
            alt={`${p.name} product preview`}
            width={1600}
            height={900}
            className="h-auto w-full object-cover"
            sizes="(max-width: 1280px) 90vw, 560px"
          />
        </motion.div>
      </div>
    </div>
  );
}

/** "Our Products" home section (replaces the old Member section). */
export function OurProducts() {
  const [i, setI] = useState(0);
  const many = PRODUCTS.length > 1;
  const go = (d: number) => setI((v) => (v + d + PRODUCTS.length) % PRODUCTS.length);
  const current = PRODUCTS[i];

  if (PRODUCTS.length === 0) return null;

  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden px-3 pt-[120px] md:pt-0">
      <div data-nav-dark className="relative flex w-full flex-col items-center overflow-hidden rounded-3xl bg-black">
        <div className="relative isolate flex w-full flex-col items-center gap-16 px-[15px] py-[108px] md:px-[30px] md:py-[150px] xl:px-12 xl:py-[108px]">
          {/* Heading row */}
          <div className="flex w-full flex-col items-start gap-[30px] md:gap-3 xl:flex-row xl:items-center xl:justify-between xl:gap-0">
            <Caption dot="var(--color-green)" color="var(--color-off-gray)" className="z-[2]">
              Our Products
            </Caption>
            <WordReveal
              as="h3"
              className="t-h3-64 w-full text-left text-white md:max-w-[550px] xl:max-w-[656px] xl:flex-1 xl:text-right"
            >
              Products We Build and Launch
            </WordReveal>
          </div>

          {/* Product panel (crossfades when sliding) */}
          <div className="relative w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ type: "tween", duration: 0.5, ease: [0.44, 0, 0.56, 1] }}
              >
                <ProductPanel p={current} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls (only when more than one product) */}
          {many && (
            <div className="flex w-full items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous product"
                onClick={() => go(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white-20 text-white transition-colors hover:bg-white hover:text-black"
              >
                <ArrowLeft size={18} />
              </button>
              <div className="flex items-center gap-2">
                {PRODUCTS.map((p, k) => (
                  <button
                    key={p.name}
                    type="button"
                    aria-label={`Show ${p.name}`}
                    onClick={() => setI(k)}
                    className={`h-2 rounded-full transition-all ${
                      k === i ? "w-6 bg-green" : "w-2 bg-white-20"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Next product"
                onClick={() => go(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white-20 text-white transition-colors hover:bg-white hover:text-black"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
