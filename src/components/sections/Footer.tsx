"use client";

import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CaretUp } from "@phosphor-icons/react";
import { RollText } from "@/components/fx/RollText";
import { Caption, SocialIcon } from "@/components/ui/Bits";
import { SOCIAL_LINKS } from "@/data/social";
import { TextTicker } from "@/components/sections/TextTicker";

/** Clean, compact flag SVGs (3:2). Rendered small with a rounded border. */
function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" width="26" height="17" aria-hidden className="block">
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.667" fill="#FF9933" />
      <rect y="13.333" width="30" height="6.667" fill="#138808" />
      <g stroke="#000080" strokeWidth="0.45">
        <circle cx="15" cy="10" r="2.5" fill="none" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const r = (n: number) => Number(n.toFixed(3));
          return (
            <line
              key={i}
              x1={r(15 + Math.cos(a) * 0.6)}
              y1={r(10 + Math.sin(a) * 0.6)}
              x2={r(15 + Math.cos(a) * 2.5)}
              y2={r(10 + Math.sin(a) * 2.5)}
            />
          );
        })}
      </g>
      <circle cx="15" cy="10" r="0.6" fill="#000080" />
    </svg>
  );
}

function USAFlag() {
  const stripeH = 20 / 13;
  return (
    <svg viewBox="0 0 30 20" width="26" height="17" aria-hidden className="block">
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} y={i * 2 * stripeH} width="30" height={stripeH} fill="#B22234" />
      ))}
      <rect width="12" height={stripeH * 7} fill="#3C3B6E" />
      <g fill="#fff">
        {Array.from({ length: 4 }).map((_, r) =>
          Array.from({ length: 5 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={1.5 + c * 2.25} cy={1.4 + r * 2.6} r="0.5" />
          )),
        )}
      </g>
    </svg>
  );
}

const NAV = [
  ["Home", "/"],
  ["Studio", "/about-us"],
  ["Services", "/services"],
  ["Projects", "/project"],
  ["Pricing", "/pricing"],
];

const NAV_DISCOVER = [
  ["Industries", "/industries"],
  ["Seller Categories", "/seller-categories"],
  ["Locations", "/locations"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

const NAV_RESOURCES = [
  ["Founder", "/founder"],
  ["Refer & Earn", "/refer-and-earn"],
  ["Knowledge Base", "/amazon-access-permission"],
];

/** Framer "Footer Nav" (bGcKEDW9w): H5 rolling link. */
function FooterNav({ label, href }: { label: string; href: string }) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group flex items-center justify-center overflow-hidden"
    >
      <RollText className="t-h5-sb text-black" lineHeight={42} distance={57}>
        {label}
      </RollText>
    </Link>
  );
}

/**
 * Per-character hover-taper wordmark, replicating the Framer "Hovertext" component.
 * Each letter reacts to the cursor near it: the hovered glyph (and up to TAPER
 * neighbours on each side) scale up, gain weight, and shift colour, with the
 * falloff linear in distance and the change smoothed by a CSS transition.
 * Colours are reversed from the reference (black bg / white hover) for our white
 * footer: letters idle in light grey and fill to near-black on hover.
 */
const HOVER = {
  base: [199, 199, 199] as const, // idle light grey
  hover: [17, 17, 17] as const, // --color-dark-black
  taper: 4, // how many neighbours on each side react (wider = smoother wave)
  scale: 1.12,
  duration: 0.4, // longer = smoother ease
  ease: "var(--ease-framer, cubic-bezier(0.22, 1, 0.36, 1))",
  wordSpacing: 0.22, // em
};

function mix(a: readonly number[], b: readonly number[], t: number) {
  const c = (i: number) => Math.round(a[i] + (b[i] - a[i]) * t);
  return `rgb(${c(0)}, ${c(1)}, ${c(2)})`;
}

function HoverText({ text, className }: { text: string; className?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  // Auto-fit: scale the font-size so the wordmark spans its container's full
  // width edge-to-edge on every screen size. Measured, not guessed, so it always
  // "touches" both sides however long the text is.
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const fit = () => {
      el.style.fontSize = ""; // fall back to the CSS clamp to get a stable base
      const cw = parent.clientWidth;
      const base = parseFloat(getComputedStyle(el).fontSize);
      const w = el.getBoundingClientRect().width;
      if (cw > 0 && w > 0) el.style.fontSize = `${((base * cw) / w) * 0.99}px`;
    };
    fit();
    // Run again next frame in case layout/fonts weren't settled on mount.
    const raf = requestAnimationFrame(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    window.addEventListener("resize", fit);
    // Re-fit once the Clash web font has loaded (its metrics change the width).
    document.fonts?.ready?.then(fit).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [text]);

  // Split into words, then letters, keeping a continuous global index (a space
  // gap consumes one index so neighbouring words still taper into each other).
  let gi = 0;
  const words = text.split(" ").map((word) => {
    const letters = word.split("").map((ch) => ({ ch, idx: gi++ }));
    gi++; // space gap
    return letters;
  });

  return (
    <span ref={ref} className={`inline-block whitespace-nowrap ${className ?? ""}`} aria-label={text}>
      {words.map((letters, wi) => (
        <span
          key={wi}
          className="inline-block whitespace-nowrap"
          style={{ marginRight: wi < words.length - 1 ? `${HOVER.wordSpacing}em` : undefined }}
        >
          {letters.map(({ ch, idx }) => {
            let t = 0;
            if (hovered !== null) {
              const d = Math.abs(idx - hovered);
              if (d <= HOVER.taper) t = 1 - d / HOVER.taper;
            }
            return (
              <span
                key={idx}
                aria-hidden
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: "inline-block",
                  color: mix(HOVER.base, HOVER.hover, t),
                  transform: `scale(${1 + (HOVER.scale - 1) * t})`,
                  transformOrigin: "center bottom",
                  transition: `transform ${HOVER.duration}s ${HOVER.ease}, color ${HOVER.duration}s ${HOVER.ease}`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/** Framer "Footer Section" (kk5Tbj01b), with the template's slide-up reveal and the parallax wordmark. */
export function Footer() {
  // Footer carries a single "Seller Categories" link (in Discover) that opens the
  // /seller-categories directory, where every category page is listed. This keeps
  // the footer tidy no matter how many categories get added in the CMS.
  const columns: [string, string[][]][] = [
    ["Navigation", NAV],
    ["Discover", NAV_DISCOVER],
    ["Resources", NAV_RESOURCES],
  ];

  const ref = useRef<HTMLElement>(null);
  // Template: footer translates -170px → 0 while it scrolls into view.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [-170, 0]);
  // Wordmark: y 200px → 0 (spring 400/60).
  const wordRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: wp } = useScroll({ target: wordRef, offset: ["start end", "end end"] });
  const wy = useSpring(useTransform(wp, [0, 1], [200, 0]), { stiffness: 400, damping: 60, mass: 1 });

  return (
    <motion.footer ref={ref} style={{ y }} className="relative z-[1] flex w-full max-w-[1920px] flex-col items-center justify-center p-3 pt-[60px] md:pt-[84px]">
      {/* "Contact Us" marquee tucked BEHIND the footer card: it peeks above the
          card's top edge and the card (z-1) covers its lower half. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 flex w-full justify-center overflow-hidden px-3">
        <TextTicker />
      </div>
      <div className="relative z-[1] flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-white px-[15px] pt-[108px] pb-[70px] md:px-[30px] xl:pr-11 xl:pl-[52px]">
        <div className="z-[1] flex w-full flex-col items-start gap-20 overflow-hidden">
          <div className="flex w-full flex-col items-start gap-[60px] overflow-hidden xl:flex-row xl:justify-between xl:gap-10">
            <div className="flex w-full max-w-[432px] flex-1 flex-col items-start gap-6">
              {/* Brand card (replaces Framer "Video Card" jHtWEbwW0) */}
              <div className="flex h-[260px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-[15px] border border-[rgba(0,0,0,0.05)] bg-[rgba(0,0,0,0.03)] px-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/ativaitsolutions-logo.webp"
                  alt="Ativa IT Solutions"
                  className="h-auto w-full max-w-[280px] object-contain"
                />
              </div>
              <div className="flex w-full flex-col items-start gap-4 overflow-hidden">
                <Caption color="var(--color-black)">Stay Connected</Caption>
                <a href="mailto:info@ativaitsolutions.com" target="_blank" rel="noreferrer" className="t-h6-24 link-underline whitespace-nowrap text-black">
                  info@ativaitsolutions.com
                </a>
                <div className="flex items-center gap-2.5 overflow-hidden pt-2">
                  {SOCIAL_LINKS.map((s) => (
                    <SocialIcon key={s.key} icon={s.key} href={s.href} variant="light" />
                  ))}
                </div>
                {/* Presence flags */}
                <div className="flex items-center gap-3 pt-3">
                  <span className="flex items-center gap-1.5">
                    <span className="overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                      <IndiaFlag />
                    </span>
                    <span className="t-p14-lh20-m text-black-50">India</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                      <USAFlag />
                    </span>
                    <span className="t-p14-lh20-m text-black-50">USA</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex w-full max-w-[760px] flex-1 flex-col items-start gap-10 overflow-hidden md:flex-row md:flex-wrap md:items-start md:gap-x-[72px] md:gap-y-10">
              {columns.map(([title, links]) => (
                <div key={title} className="flex flex-col items-start gap-[30px] overflow-hidden">
                  <p className="t-p16-lh24-sb text-black">{title}</p>
                  <div className="flex flex-col items-start gap-2 overflow-hidden">
                    {links.map(([l, h]) => (
                      <FooterNav key={l} label={l} href={h} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[23px] overflow-hidden">
            <div className="h-px w-full overflow-hidden bg-black-10" />
            <div className="flex w-full flex-col items-start gap-[30px] overflow-hidden md:flex-row md:items-center md:justify-between md:gap-0">
              <p className="t-p14-lh20-m flex-1">©2026 Ativa IT Solutions. All Rights Reserved.</p>
              <div className="flex w-full flex-1 items-center justify-between overflow-hidden">
                <Link href="/terms-of-use" className="t-p14-lh20-m link-hover flex-1">
                  Terms of Use
                </Link>
                <Link href="/privacy-policy" className="t-p14-lh20-m link-hover flex-1">
                  Privacy Policy
                </Link>
                <Link href="#hero" aria-label="Back to top" className="flex items-center justify-center gap-2.5 overflow-hidden">
                  <CaretUp size={20} color="var(--color-dark-black)" weight="bold" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Wordmark fills the card left-to-right and down to the bottom, with a
            small uniform breathing gap on all three sides. Negative margins cancel
            the card's own padding; the px/pb here set the gap the text sits inside. */}
        <div
          ref={wordRef}
          // className="-mx-[15px] -mb-[70px] mt-2 flex items-end px-6 pb-7 md:-mx-[30px] xl:-mr-11 xl:-ml-[52px]"
          className="mx-auto -mb-[70px] mt-2 flex items-end px-6 pb-7"
        >
          <motion.div
            style={{ y: wy }}
            className="w-full text-center font-[family-name:var(--font-clash)] text-[clamp(28px,11vw,220px)] leading-[0.78] font-semibold tracking-[-0.045em] text-dark-black"
          >
            <HoverText text="Ativa IT Solutions" />
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
