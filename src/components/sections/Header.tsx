"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ease } from "@/lib/framer";
import { MenuCTA } from "@/components/ui/Buttons";
import { NavLink } from "@/components/ui/Bits";

/**
 * Keeps the (fixed) light header legible while scrolling: flips logo + buttons
 * to light over dark sections and to dark over light ones. A section is "dark"
 * when it carries `data-nav-dark`; we flip when one sits under the header band.
 * Disabled on the inner (always-dark) template.
 */
function useOverDark(enabled: boolean) {
  const [overDark, setOverDark] = useState(true); // home opens over the dark hero
  useEffect(() => {
    if (!enabled) return;
    const BAND = 52; // ~vertical centre of the logo on phone/tablet
    let raf = 0;
    const check = () => {
      raf = 0;
      let over = false;
      document.querySelectorAll<HTMLElement>("[data-nav-dark]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= BAND && r.bottom >= BAND) over = true;
      });
      setOverDark(over);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);
  return overDark;
}

const NAV = [
  { label: "Studio", href: "/about-us" },
  { label: "Project", href: "/project", count: "(12)" },
  { label: "Service", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
];

/**
 * Framer "Header Section" (gHpKniYb1).
 * light (Main-Template: Home, Contact, 404): white logo / glass pill, enters after 1.4s,
 *   fixed with 100px blur on tablet/phone.
 * dark (Inner-Template: all other pages): dark logo, black-3% pill, black text, no entrance,
 *   absolute on every breakpoint.
 */
export function Header({ onMenu, dark = false }: { onMenu: () => void; dark?: boolean }) {
  // Positioning stays template-based (`dark`); only the colours adapt to the
  // section currently under the header so it never disappears while scrolling.
  const overDark = useOverDark(!dark);
  const appearDark = dark ? true : !overDark;
  const text = appearDark ? "var(--color-black)" : "var(--color-white)";
  const count = appearDark ? "var(--color-dark-gray)" : "var(--color-white)";
  return (
    <motion.header
      className={`top-0 right-0 left-0 z-10 mx-auto w-full max-w-[1920px] xl:absolute xl:top-6 ${dark ? "absolute" : "fixed"}`}
      initial={dark ? false : { opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "tween", ease: ease.reveal, duration: 1.1, delay: 1.4 }}
    >
      <nav className="flex flex-col items-center px-[30px] py-3 backdrop-blur-[100px] xl:py-0 xl:pr-[58px] xl:pl-[62px] xl:backdrop-blur-none">
        <div className="flex w-full items-center justify-between py-[7px] xl:py-0">
          <Link href="/" className="block shrink-0" aria-label="Ativa IT Solutions home">
            {/* Brand logo. On the dark home hero it is turned white with a CSS filter. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ativaitsolutions-logo.webp"
              alt="Ativa IT Solutions"
              className="h-12 w-auto md:h-14 xl:h-16 [transition:filter_0.3s_ease]"
              style={appearDark ? undefined : { filter: "brightness(0) invert(1)" }}
            />
          </Link>

          <div
            className={`hidden items-center gap-14 rounded-[100px] border p-7 backdrop-blur-[12px] xl:flex ${
              appearDark ? "border-[rgba(0,0,0,0.05)] bg-[rgba(0,0,0,0.03)]" : "border-white-10 bg-white-10"
            }`}
          >
            {NAV.map((n) => (
              <NavLink key={n.label} {...n} color={text} countColor={count} />
            ))}
          </div>

          <div className="hidden xl:block">
            <MenuCTA variant="meet" dark={appearDark} />
          </div>
          <div className="xl:hidden">
            <MenuCTA variant="menu" dark={appearDark} onClick={onMenu} />
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
