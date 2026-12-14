"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { img } from "@/lib/framer";

const RING =
  "M 140 279.5 C 62.956 279.5 0.5 217.044 0.5 140 L 0.5 140 C 0.5 62.956 62.956 0.5 140 0.5 L 140 0.5 C 217.044 0.5 279.5 62.956 279.5 140 L 279.5 140 C 279.5 217.044 217.044 279.5 140 279.5 Z";

/** Framer "Magic Cursor" (n7sWwso58): 280px ring with a centered label. */
function RingLabel({ label }: { label: string }) {
  return (
    <div className="relative flex h-[280px] w-[280px] items-center justify-center">
      <svg className="absolute inset-0" width="280" height="280" viewBox="0 0 280 280" fill="none">
        <path d={RING} stroke="#fff" strokeWidth={1} />
      </svg>
      <p className="t-p20-lh30 relative z-[1] whitespace-nowrap text-white">{label}</p>
    </div>
  );
}

/** Replace with your own reel. Framer's YouTube component used its default video. */
const YOUTUBE_ID = "smPos0mJvh8";

/** Framer "Video Section" (nXyDeJzwS). */
export function Showreel() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Framer scroll transform: image scale 1.25 → 1 while the card enters the viewport (spring 400/60).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [1.25, 1]), { stiffness: 400, damping: 60, mass: 1 });

  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden px-3">
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label="Watch showreel"
        onClick={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left - 140);
          my.set(e.clientY - r.top - 140);
        }}
        className="relative flex h-[670px] w-full items-end overflow-hidden rounded-3xl pr-1.5 pb-12 pl-3 md:h-[900px] md:pl-[30px] xl:cursor-none"
      >
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-3xl bg-cover bg-center"
          style={{ backgroundImage: `url(${img("lRfwOE769UqUNTfq4ZvKyJzAupI.png")})`, scale }}
        />

        {/* Static ring on tablet/phone */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 xl:hidden">
          <RingLabel label="Click to play" />
        </div>

        {/* Cursor-following ring on desktop */}
        <motion.div
          className="pointer-events-none absolute top-0 left-0 z-[2] hidden xl:block"
          style={{ x: mx, y: my }}
          animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0.2 }}
        >
          <RingLabel label="Watch video" />
        </motion.div>

        <div className="relative flex w-full flex-col items-start justify-between gap-[30px] overflow-clip xl:flex-row xl:items-center">
          <h2 className="t-h2-120 flex-1 text-white">Show reel</h2>
          <h2 className="t-h2-120 flex-1 text-left text-white xl:text-right">2025®</h2>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-10 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <div className="absolute inset-0 bg-light-gray backdrop-blur-[20px]" />
            <div
              className="relative aspect-[1.77] w-[90%] overflow-hidden rounded-3xl border border-light-gray md:w-[80%] xl:w-[70%]"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
                title="Showreel"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
