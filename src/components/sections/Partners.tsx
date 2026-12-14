"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/framer";
import { Caption } from "@/components/ui/Bits";

// All client logos live in /public/client-logos/mono (pre-normalized grey set).
const LOGOS = [
  "24x7mail.webp", "360st.webp", "The_Cobbler_Elegance.webp", "ag.webp", "altus.webp",
  "at.webp", "baldr-e1783954550646.webp", "benchmaster-e1784020483604.webp", "cc.webp",
  "cd.webp", "clear-e1783954665374.webp", "da.webp", "dr-alex.webp", "fap.webp",
  "foshion.webp", "geffen.webp", "gps-e1784020452615.webp", "gpw.webp", "gurusonic.webp",
  "health-iq.webp", "hf.webp", "ihu.webp", "jhp.webp", "kss.webp", "kt.webp", "lmj.webp",
  "loveplay-e1784020401594.webp", "maxpro.webp", "mfj.webp", "mg.webp", "mj.webp",
  "mlnt.webp", "mp4l-e1784020350617.webp", "mr-shipper.webp", "mrm.webp", "mt.webp",
  "nritya.webp", "perfect-edu.webp", "pf.webp", "prodiify-logo.webp", "qolorr.webp",
  "rack-bank.webp", "rotary.webp", "rs.webp", "saba-e1783954518976.webp", "tandoor.webp",
  "tc.webp", "toofan.webp", "vc.webp", "wallbees-e1784020522286.webp", "woodcrest-logo.webp",
  "work-for-tech.webp",
];

// Number of visible logo slots (4 top row + 3 bottom row), matching the design.
const TOP_COUNT = 4;
const BOTTOM_COUNT = 3;
const SLOTS = TOP_COUNT + BOTTOM_COUNT;

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** One logo slot that cross-fades its current logo (dark on transparent). */
function LogoSlot({ file }: { file: string }) {
  return (
    <div className="relative flex h-[56px] w-full items-center justify-center overflow-visible md:w-[190px]">
      <AnimatePresence initial={false}>
        <motion.img
          key={file}
          src={`/client-logos/mono-dark/${file}`}
          alt="Client logo"
          className="absolute max-h-[56px] w-auto max-w-[190px] object-contain"
          initial={{ opacity: 0, y: 14, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.94 }}
          transition={{ type: "tween", ease: ease.agenzo, duration: 0.55 }}
        />
      </AnimatePresence>
    </div>
  );
}

/** Framer "Partners Section" (Ua3ITo3GE) — now a self-cycling client logo cloud. */
export function Partners() {
  // Deterministic first paint (avoids hydration mismatch); randomized after mount.
  const [current, setCurrent] = useState<string[]>(() => LOGOS.slice(0, SLOTS));
  // Slot changed on the previous tick — never change the same position twice in a row.
  const lastSlotRef = useRef<number>(-1);

  useEffect(() => {
    // Seed with a random, de-duplicated set once on the client.
    setCurrent(shuffle(LOGOS).slice(0, SLOTS));

    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setCurrent((prev) => {
        const used = new Set(prev);
        const candidates = LOGOS.filter((l) => !used.has(l));
        if (candidates.length) {
          // Pick any slot except the one we just changed last tick.
          const slotChoices = prev
            .map((_, i) => i)
            .filter((i) => i !== lastSlotRef.current);
          const slot = slotChoices[Math.floor(Math.random() * slotChoices.length)];
          lastSlotRef.current = slot;
          const next = [...prev];
          next[slot] = candidates[Math.floor(Math.random() * candidates.length)];
          return next;
        }
        return prev;
      });
      // Staggered, slightly random cadence for organic movement.
      timer = setTimeout(tick, 1800 + Math.random() * 1800);
    };
    timer = setTimeout(tick, 1400);
    return () => clearTimeout(timer);
  }, []);

  const top = current.slice(0, TOP_COUNT);
  const bottom = current.slice(TOP_COUNT, SLOTS);

  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-off-white px-[15px] pt-[140px] pb-[120px] md:flex-row md:px-[30px] md:pt-[150px] md:pb-[100px] xl:px-[60px] xl:pt-[108px] xl:pb-[216px]">
      <div className="flex w-full flex-col items-start gap-10 xl:flex-row xl:justify-between xl:gap-0">
        <div className="flex w-full max-w-[226px] flex-col items-start gap-[46px] overflow-hidden xl:flex-1">
          <Caption>Our client relationships</Caption>
          <p className="t-p16-lh24-r w-full text-left text-dim-gray">
            Trusted by growing brands across 12 countries worldwide
          </p>
        </div>
        <div className="flex w-full max-w-[888px] flex-col items-end gap-12 xl:flex-1">
          <div className="grid w-full grid-cols-2 items-center gap-10 md:flex md:justify-start xl:justify-end xl:gap-20">
            {top.map((file, k) => (
              <LogoSlot key={`t${k}`} file={file} />
            ))}
          </div>
          <div className="grid w-full grid-cols-2 items-center gap-10 md:flex md:justify-end xl:gap-20">
            {bottom.map((file, k) => (
              <LogoSlot key={`b${k}`} file={file} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
