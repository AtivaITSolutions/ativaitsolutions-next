"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Clock } from "@phosphor-icons/react";
import { coverGradient, type PostCard } from "@/lib/posts";

/** Branded avatar fallback: initial on a dark chip (brand author has no image). */
function Avatar({ src, name }: { src: string | null; name: string }) {
  if (src) {
    return <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${src})` }} />;
  }
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dark-black text-[16px] font-semibold text-green">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

/**
 * Framer "Blog Card" (DA5eeRTfy): the meta bar and cover image sit in one white
 * card (seamless at rest and on hover) and the image zooms on hover. Driven by a
 * normalised Payload PostCard; posts with no coverImage render the deterministic
 * on-brand gradient.
 */
export function BlogCard({ b }: { b: PostCard }) {
  const hero = b.image
    ? { backgroundImage: `url(${b.image})` }
    : { backgroundImage: coverGradient(b.slug) };
  return (
    <Link href={`/blog/${b.slug}`} className="flex w-full items-center gap-2.5">
      <motion.div initial="rest" animate="rest" whileHover="hover" className="flex w-full flex-col items-start gap-6 overflow-hidden">
        <div className="flex w-full flex-col items-start overflow-hidden rounded-2xl bg-white">
          <div className="flex w-full items-center justify-between px-6 py-4">
            <div className="flex flex-1 items-center gap-4 overflow-hidden">
              <Avatar src={b.author.avatar} name={b.author.name} />
              <div className="flex flex-1 flex-col items-start overflow-hidden">
                <p className="t-p16-lh24 w-full text-black">{b.author.name}</p>
                <p className="t-p12-lh16 w-full">{b.author.role}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 overflow-hidden">
              <Clock size={16} color="var(--color-dim-gray)" weight="light" />
              <p className="t-p12-lh16 whitespace-nowrap">{b.date}</p>
            </div>
          </div>
          <div className="flex w-full items-center justify-center overflow-hidden px-1 pb-1">
            <div className="flex w-full flex-col items-center justify-center overflow-hidden rounded-xl">
              <motion.div
                className="h-[270px] w-full bg-cover bg-center"
                style={hero}
                variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
                transition={{ type: "spring", duration: 2.8, bounce: 0.25 }}
              />
            </div>
          </div>
        </div>
        <p className="t-p20-lh28 line-clamp-2 w-full text-dark-black">{b.title}</p>
      </motion.div>
    </Link>
  );
}
