"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FacebookLogo, InstagramLogo, LinkedinLogo, YoutubeLogo } from "@phosphor-icons/react";
import { RollText } from "@/components/fx/RollText";

/** Framer "Caption" (zwVqtbr3u): 8px dot + P16 LH20 semibold label. */
export function Caption({
  children,
  dot = "var(--color-dark-black)",
  color = "var(--color-dark-black)",
  className = "",
}: {
  children: string;
  dot?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: dot }} />
      <p className="t-p16-lh20-sb whitespace-nowrap" style={{ color }}>
        {children}
      </p>
    </div>
  );
}

const icons = { facebook: FacebookLogo, instagram: InstagramLogo, youtube: YoutubeLogo, linkedin: LinkedinLogo };

/**
 * Framer "Social Icon" (PaaCQ6GSU).
 * dark: off-black disc, white icon; hover a white fill rises from the bottom and the icon turns black.
 * light: 1px black-10 outline, dark icon; hover white fill rises.
 */
export function SocialIcon({
  icon,
  href,
  variant = "dark",
  size,
}: {
  icon: keyof typeof icons;
  href: string;
  variant?: "dark" | "light";
  size?: number;
}) {
  const Icon = icons[icon];
  const dark = variant === "dark";
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial="rest"
      animate="rest"
      whileHover="hover"
      className={`relative flex items-center justify-center overflow-hidden rounded-[50px] ${
        dark ? "bg-off-black p-3 backdrop-blur-[6px]" : "border border-black-10 p-4"
      }`}
      style={size ? { width: size, height: size } : undefined}
    >
      <motion.span
        className="absolute right-0 bottom-0 bg-white"
        style={{ borderRadius: 20 }}
        variants={{
          rest: { height: 4, width: dark ? 41 : 52, y: dark ? 16 : 16, opacity: 1 },
          hover: { height: "100%", width: "100%", y: 0 },
        }}
        transition={{ type: "tween", ease: [0.44, 0, 0.56, 1], duration: 0.4 }}
      />
      <motion.span
        className="relative z-[1] flex"
        variants={{
          rest: { color: dark ? "rgb(255,255,255)" : "rgb(17,17,17)" },
          hover: { color: dark ? "rgb(0,0,0)" : "rgb(17,17,17)" },
        }}
        transition={{ type: "tween", ease: [0.44, 0, 0.56, 1], duration: 0.4 }}
      >
        <Icon size={dark ? 16 : 20} weight="regular" />
      </motion.span>
    </motion.a>
  );
}

/** Framer "Avatar" (LWVzWJTG2): 44px circle inside a 24px-wide slot, so avatars overlap by 20px. */
export function Avatar({ src, count }: { src?: string; count?: string }) {
  return (
    <div className="relative flex h-11 w-6 items-center overflow-visible">
      {count ? (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-3xl bg-dark-black">
          <span className="t-p14-lh18-m">{count}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Avatar" className="h-11 w-11 max-w-none shrink-0 rounded-3xl object-cover" />
      )}
    </div>
  );
}

/**
 * Framer "Loading Bar" (LGeu0VCvI): 2px black-10 track, dark fill grows 0 → 100% over 4s (linear).
 * state: "active" plays, "done" full, "idle" empty.
 */
export function LoadingBar({ state }: { state: "active" | "done" | "idle" }) {
  return (
    <div className="h-0.5 flex-1 overflow-hidden rounded-[50px] bg-black-10">
      <motion.div
        className="h-full bg-dark-black"
        initial={{ width: state === "done" ? "100%" : "0%" }}
        animate={{ width: state === "idle" ? "0%" : "100%" }}
        transition={state === "active" ? { type: "tween", ease: "linear", duration: 4, delay: 0.4 } : { duration: 0 }}
      />
    </div>
  );
}

/** Framer "Scroll Bar" (d7DXpLEfw): 1×135 track, bar grows 50px → 80% after 1s (spring 4s, no bounce). */
export function ScrollBar({
  track = "var(--color-white-20)",
  bar = "var(--color-white)",
}: {
  track?: string;
  bar?: string;
}) {
  return (
    <div className="flex h-[135px] w-px flex-col items-center overflow-hidden" style={{ background: track }}>
      <motion.div
        className="w-full"
        style={{ background: bar }}
        initial={{ height: 50 }}
        animate={{ height: [50, 108, 50] }}
        transition={{ type: "tween", duration: 8, delay: 1, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 1] }}
      />
    </div>
  );
}

/** Framer "Header Nav" (VbGvKy1LB): rolling nav label, optional count. */
export function NavLink({
  href,
  label,
  count,
  color = "var(--color-white)",
  countColor = "var(--color-white)",
}: {
  href: string;
  label: string;
  count?: string;
  color?: string;
  countColor?: string;
}) {
  return (
    <Link href={href} className="group flex items-start justify-center gap-1 overflow-hidden py-[5px]">
      <RollText className="t-p18-lh18" style={{ color }} lineHeight={18} distance={33}>
        {label}
      </RollText>
      {count ? (
        <span className="t-p12-lh12" style={{ color: countColor }}>
          {count}
        </span>
      ) : null}
    </Link>
  );
}
