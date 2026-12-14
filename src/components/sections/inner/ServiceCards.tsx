"use client";

import { motion } from "motion/react";
import { img, ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";
import { PrimaryButton } from "@/components/ui/Buttons";
import { MountFade } from "@/components/sections/inner/PageHero";
import { SERVICE_CATEGORIES, services, type Service } from "@/data/services";



const fade = { type: "tween" as const, ease: ease.framer as unknown as [number, number, number, number], duration: 0.6, delay: 0.4 };

/** Framer "Service Card-Featured" (ffCpNBKgi). */
function ServiceCard({ s }: { s: Service }) {
  return (
    <div className="flex w-full flex-col items-start gap-3 overflow-hidden rounded-3xl bg-white p-[15px] md:p-[30px] xl:flex-row xl:p-10">
      <div className="flex w-full max-w-[321px] items-start gap-3 xl:flex-1">
        <h2 className="t-h2-120 w-full text-dark-black">{s.num}</h2>
      </div>
      <div className="flex w-full flex-col items-start gap-11 xl:flex-1">
        <div className="flex w-full flex-col items-start gap-8">
          <motion.h5
            className="t-h5-med w-full text-dark-black"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ type: "spring", duration: 1.2, bounce: 0.1 }}
          >
            {s.title}
          </motion.h5>
          {/* Framer "Award Tag", pill variant */}
          <div className="flex w-full flex-wrap items-center gap-2 overflow-hidden md:flex-nowrap">
            {s.tags.map((t) => (
              <span key={t} className="flex items-center justify-center rounded-[126px] border border-black-10 px-5 py-2">
                <span className="t-p14-lh25 text-black-70">{t}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-11 overflow-clip xl:flex-row">
          <motion.div
            className="h-[250px] w-full max-w-[432px] overflow-hidden rounded-2xl bg-cover bg-center xl:flex-1"
            style={{ backgroundImage: `url(${img(s.image)})` }}
            initial={{ opacity: 0, x: 118 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={fade}
          />
          <div className="flex w-full flex-col items-start gap-[60px] md:items-end xl:flex-1 xl:items-start xl:gap-[130px]">
            <motion.p
              className="t-p16-lh24-r w-full max-w-[333px] text-black-70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={fade}
            >
              {s.desc}
            </motion.p>
            <PrimaryButton href={`/services/${s.slug}`} variant="secondary">
              Explore Now
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/** /services "Services Section". */
export function ServicesList() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-start overflow-hidden bg-off-white px-[15px] pt-5 pb-[60px] md:px-[30px] md:py-[108px] xl:px-[60px]">
      <MountFade className="flex w-full flex-col items-start gap-20 overflow-hidden md:gap-[108px]">
        {SERVICE_CATEGORIES.map((cat) => {
          const list = services.filter((s) => s.category === cat.key);
          if (!list.length) return null;
          return (
            <div key={cat.key} id={cat.key.toLowerCase()} className="flex w-full scroll-mt-32 flex-col items-start gap-10 overflow-hidden md:gap-14">
              <div className="flex w-full items-center justify-between gap-4">
                <Caption dot="var(--color-green)">{cat.caption}</Caption>
                <p className="t-p14-lh20-m text-black-50">
                  {String(list.length).padStart(2, "0")} {list.length === 1 ? "service" : "services"}
                </p>
              </div>
              <div className="flex w-full flex-col items-start gap-3 overflow-hidden">
                {list.map((s) => (
                  <ServiceCard key={s.slug} s={s} />
                ))}
              </div>
            </div>
          );
        })}
      </MountFade>
    </section>
  );
}
