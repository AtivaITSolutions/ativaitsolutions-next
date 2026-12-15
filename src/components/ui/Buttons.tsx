"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ChatText } from "@phosphor-icons/react";
import { RollText } from "@/components/fx/RollText";

const spring07 = { type: "spring" as const, duration: 0.7, bounce: 0.15 };

/**
 * Framer "Primary Button" (v4NN7jzPU).
 * variant "primary" = white pill / dark circle, "secondary" = black pill / white circle.
 * Hover: the circle expands to 95% width, label rolls up and inverts, arrow slides.
 */
export function PrimaryButton({
  children,
  href,
  variant = "primary",
}: {
  children: string;
  href: string;
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";
  const pill = isPrimary ? "var(--color-white)" : "var(--color-black)";
  const circle = isPrimary ? "var(--color-dark-black)" : "var(--color-white)";
  const textRest = isPrimary ? "var(--color-dark-black)" : "var(--color-white)";
  const textHover = isPrimary ? "var(--color-white)" : "var(--color-black)";
  const icon = isPrimary ? "var(--color-white)" : "var(--color-black)";

  return (
    <motion.span initial="rest" animate="rest" whileHover="hover" className="inline-flex">
      <Link
        href={href}
        className="relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-[50px] py-1 pr-1 pl-5"
        style={{ background: pill }}
      >
        {/* BG circle that expands on hover */}
        <motion.span
          className="absolute top-1/2 right-1 h-10 -translate-y-1/2 rounded-[35px]"
          style={{ background: circle }}
          variants={{ rest: { width: 40 }, hover: { width: "95%" } }}
          transition={spring07}
        />
        {/* Label (two copies, 24px line, 5px gap) */}
        <span className="relative z-[1] block h-6 overflow-hidden">
          <motion.span
            className="flex flex-col items-center gap-[5px]"
            variants={{ rest: { y: 0 }, hover: { y: -29 } }}
            transition={spring07}
          >
            {[0, 1].map((i) => (
              <motion.span
                key={i}
                aria-hidden={i === 1}
                className="t-p16-lh24-sb block whitespace-nowrap"
                variants={{ rest: { color: textRest }, hover: { color: textHover } }}
                transition={spring07}
              >
                {children}
              </motion.span>
            ))}
          </motion.span>
        </span>
        {/* Arrow box: 10px padding, 20×20 window, two arrows sliding */}
        <span className="relative z-[1] flex items-center justify-center p-2.5">
          <span className="flex h-5 w-5 items-center overflow-hidden">
            <motion.span
              className="flex gap-2.5"
              variants={{ rest: { x: 0 }, hover: { x: -30 } }}
              transition={spring07}
            >
              <ArrowRight size={20} color={icon} weight="regular" />
              <ArrowRight size={20} color={icon} weight="regular" aria-hidden />
            </motion.span>
          </span>
        </span>
      </Link>
    </motion.span>
  );
}

/** Framer "Secondary Button" (hScYcFa06): outline pill with dot. */
export function SecondaryButton({ children, href }: { children: string; href: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center justify-center gap-4 overflow-hidden rounded-[100px] border border-white-20 px-5 py-4"
    >
      <RollText className="t-p16-lh24-sb" lineHeight={24} distance={55}>
        {children}
      </RollText>
      <span className="h-1.5 w-1.5 rounded-full bg-off-gray" />
    </Link>
  );
}

/**
 * Framer "Pricing Button" (Sg8ttMElR).
 * primary = off-black, secondary = white, tertiary = dark-black (used in About card).
 */
export function PricingButton({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: string;
  href: string;
  variant?: "primary" | "secondary" | "tertiary";
  className?: string;
}) {
  const bg = { primary: "bg-off-black", secondary: "bg-white", tertiary: "bg-dark-black" }[variant];
  const text =
    variant === "secondary"
      ? "t-p16-lh24-ls0 text-dark-black"
      : variant === "tertiary"
        ? "t-p16-lh24 text-white"
        : "t-p16-lh24-ls0";
  return (
    <Link
      href={href}
      className={`group flex items-center justify-center overflow-hidden rounded-[50px] px-[94px] py-5 text-center ${bg} ${className}`}
    >
      <RollText className={text} lineHeight={24} distance={64}>
        {children}
      </RollText>
    </Link>
  );
}

/**
 * Framer "Menu CTA" (hUKIXp18e).
 * "meet" (desktop) goes to the /contact page; "menu" (tablet/phone) opens the menu overlay.
 */
export function MenuCTA({
  variant = "meet",
  dark = false,
  onClick,
}: {
  variant?: "meet" | "menu";
  dark?: boolean;
  onClick?: () => void;
}) {
  const color = dark ? "var(--color-black)" : "var(--color-white)";
  const border = dark ? "1px solid var(--color-black-20)" : "1px solid var(--color-white-20)";
  const label = variant === "meet" ? "Meet" : "Menu";
  const inner = (
    <>
      <RollText className="t-p16-lh24-ls0" style={{ color, transition: "color 0.3s ease" }} lineHeight={24} distance={66}>
        {label}
      </RollText>
      {variant === "meet" ? (
        <ChatText size={24} color={color} weight="light" style={{ transition: "color 0.3s ease" }} />
      ) : (
        <span className="relative block h-4 w-[18px]" aria-hidden>
          {/* five 4px dots (Framer "Icon" frame) */}
          {[
            [0, 0],
            [14, 0],
            [7, 6],
            [0, 12],
            [14, 12],
          ].map(([l, t], i) => (
            <span
              key={i}
              className="absolute h-1 w-1 rounded-full transition-colors duration-300"
              style={{ left: l, top: t, background: color }}
            />
          ))}
        </span>
      )}
    </>
  );
  const cls =
    "group inline-flex items-center gap-5 overflow-hidden rounded-[100px] px-7 py-4 [transition:border-color_0.3s_ease]";
  return variant === "meet" ? (
    <Link href="/contact" className={cls} style={{ border }}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={`${cls} cursor-pointer bg-transparent`} style={{ border }}>
      {inner}
    </button>
  );
}
