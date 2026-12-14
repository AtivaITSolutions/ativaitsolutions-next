"use client";

import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { CaretUp } from "@phosphor-icons/react";
import { RollText } from "@/components/fx/RollText";
import { Caption, SocialIcon } from "@/components/ui/Bits";
import { SOCIAL_LINKS } from "@/data/social";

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
    <motion.footer ref={ref} style={{ y }} className="relative z-[1] flex w-full max-w-[1920px] items-center justify-center overflow-hidden p-3">
      <div className="flex w-full flex-col items-start gap-10 overflow-hidden rounded-3xl bg-white px-[15px] pt-[108px] pb-[70px] md:px-[30px] xl:pr-11 xl:pl-[52px]">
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

        <div ref={wordRef} className="flex w-full items-start justify-center">
          <motion.p
            style={{ y: wy }}
            className="font-[family-name:var(--font-clash)] text-[86px] leading-[60px] font-semibold tracking-[-2.75px] whitespace-nowrap text-dark-black md:text-[190px] md:leading-[127px] md:tracking-[-5.71px] xl:text-[338px] xl:leading-[226px] xl:tracking-[-10.14px]"
          >
            Ativa
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
}
