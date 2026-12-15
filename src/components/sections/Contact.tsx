"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Clock, GlobeSimple } from "@phosphor-icons/react";
import { img } from "@/lib/framer";
import { WordReveal } from "@/components/fx/WordReveal";
import { RollText } from "@/components/fx/RollText";
import { Caption } from "@/components/ui/Bits";

export type Status = "idle" | "pending" | "success" | "error";

/** Framer "Form Button" (jCJO_iJd0) with pending / success / error states. Used by the blog newsletter form. */
export function FormButton({ status, label = "Send Message" }: { status: Status; label?: string }) {
  const bg = status === "error" ? "bg-[rgba(255,34,68,0.15)]" : "bg-dark-black";
  return (
    <button
      type="submit"
      disabled={status === "pending"}
      className={`group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-[100px] p-[22px] select-none ${bg}`}
      style={{ transition: "background-color 0.4s var(--ease-agenzo)" }}
    >
      {status === "pending" ? (
        <motion.span
          className="block h-5 w-5 rounded-full"
          style={{
            background: "conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,0) 7.2deg, rgb(255,255,255) 342deg)",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, ease: "linear", repeat: Infinity }}
        />
      ) : (
        <RollText
          className="t-p16-lh24"
          style={{ color: status === "error" ? "rgb(240,10,10)" : "var(--color-white)" }}
          lineHeight={24}
          distance={58}
        >
          {status === "success" ? "Thank you" : status === "error" ? "Something went wrong" : label}
        </RollText>
      )}
    </button>
  );
}

const TEAM = ["EAw3dxXhsZuFG4YWUNQKm7F2k.png", "SixlCTIqYJZNwKK4xoXsIGQl7ro.png", "b26UvLFCpEnl5UVzWzoNn8yOxSs.png", "Wpp5XejzwJtG28V8W7tMTaHqQcI.png"];

/** Calendly scheduling link, themed to the monochrome editorial look (white bg, near-black CTA). */
const CALENDLY_URL =
  "https://calendly.com/marketplace-growth/30min" +
  "?hide_gdpr_banner=1" +
  "&resize=1" +
  "&background_color=ffffff" +
  "&text_color=111111" +
  "&primary_color=111111";

/**
 * Inline Calendly booking widget. Loads the Calendly script once and
 * initialises the embed imperatively so it survives client navigation.
 */
export function CalendlyInline() {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const SRC = "https://assets.calendly.com/assets/external/widget.js";

    function init() {
      const Calendly = (window as unknown as { Calendly?: { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void } }).Calendly;
      if (ref.current && Calendly) {
        ref.current.innerHTML = "";
        Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement: ref.current });
        setLoaded(true);
      }
    }

    // Calendly's widget.js keeps the injected iframe at height:100%, so we must size the
    // CONTAINER (not the iframe) to the real content height it reports via page_height.
    // This makes the whole booking view show with no internal scrollbar and no empty space.
    function onMessage(e: MessageEvent) {
      if (typeof e.origin === "string" && e.origin.indexOf("calendly.com") === -1) return;
      const data = e.data as { event?: string; payload?: { height?: number | string } };
      if (data?.event === "calendly.page_height" && data.payload?.height && ref.current) {
        ref.current.style.height = String(data.payload.height).replace("px", "") + "px";
      }
    }
    window.addEventListener("message", onMessage);

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (existing && (window as unknown as { Calendly?: unknown }).Calendly) {
      init();
      return () => window.removeEventListener("message", onMessage);
    }
    const script = existing ?? document.createElement("script");
    if (!existing) {
      script.src = SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", init);
    return () => {
      script.removeEventListener("load", init);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-white">
      {/* The Calendly iframe is injected here; its height auto-grows via the page_height message above. */}
      <div ref={ref} className="h-[720px] w-full [&_iframe]:block [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:rounded-3xl" style={{ minWidth: 320 }} />

      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-3xl bg-white">
          <motion.span
            className="block h-8 w-8 rounded-full"
            style={{
              background: "conic-gradient(from 0deg at 50% 50%, rgba(17,17,17,0) 7.2deg, rgb(17,17,17) 342deg)",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, ease: "linear", repeat: Infinity }}
          />
          <p className="t-p14-lh20-m text-black-50">Loading calendar…</p>
        </div>
      )}
    </div>
  );
}


/** Shared "Have a project in mind?" heading, support row, form and team card (home Contact section + /contact). */
export function ContactBody() {
  return (
    <>
      <div className="relative flex w-full max-w-[800px] flex-col items-center gap-20 overflow-hidden">
        <div className="flex w-full flex-col items-center gap-3 md:gap-[11px] xl:gap-10">
          <Caption dot="var(--color-white)" color="var(--color-white)">
            Let’s connect with Us
          </Caption>
          <WordReveal as="h3" className="t-h3-64 w-full text-center whitespace-pre-wrap text-white">
            {"Have A Project  in Mind?"}
          </WordReveal>
          <p className="t-p16-lh24 w-full max-w-[321px] text-center text-white-70">
            Tell us about your project whether it’s a website, SEO, or marketing.
          </p>
        </div>
        <div className="flex w-full max-w-[500px] flex-col items-start gap-5 md:flex-row md:gap-10">
          <div className="flex w-full flex-1 items-center gap-2 overflow-hidden">
            <Clock size={24} color="#fff" weight="light" />
            <p className="t-p16-lh24-sb flex-1 text-white">24/7 Full Time Support</p>
          </div>
          <div className="flex w-full flex-1 items-center gap-2 overflow-hidden">
            <GlobeSimple size={24} color="#fff" weight="light" />
            <p className="t-p16-lh24-sb flex-1 text-white">365/12 Full Time Support</p>
          </div>
        </div>
      </div>

      <div className="relative flex w-full max-w-[654px] flex-col items-center gap-16 overflow-hidden">
        <CalendlyInline />

        <div className="flex w-full max-w-[433px] flex-col items-center gap-5 rounded-3xl bg-light-black p-7">
          <Caption dot="var(--color-green)" color="var(--color-white)">
            Available for work
          </Caption>
          <div className="h-px w-full overflow-hidden border-t border-dashed border-white-20" />
          <div className="flex w-full items-center justify-center gap-[18px] overflow-hidden">
            <div className="flex items-center">
              {TEAM.map((t, k) => (
                <motion.div
                  key={t}
                  className="relative flex h-11 w-6 items-center"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ type: "spring", duration: 1.5, bounce: 0.2, delay: 0.6 + k * 0.05 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(t)} alt="Avatar" className="h-11 w-11 max-w-none shrink-0 rounded-3xl border border-gray object-cover" />
                </motion.div>
              ))}
            </div>
            <div className="flex w-full max-w-[125px] flex-1 flex-col items-start gap-1 pl-[18px]">
              <p className="t-p16-lh24 w-full text-white">Our team</p>
              <p className="w-full text-[12px] leading-4 text-white-70">#Creative Squad</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/** Framer "Contact Section" (Te6hmoLqo). */
export function Contact() {
  return (
    <section className="flex w-full max-w-[1920px] flex-col items-center overflow-hidden px-3 pt-[108px] md:flex-row">
      <div
        data-nav-dark
        className="relative flex w-full flex-col items-center gap-16 overflow-hidden rounded-3xl px-[15px] py-[120px] md:px-[30px] md:py-[150px] xl:px-12 xl:py-[216px]"
      >
        <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl bg-black" />

        <ContactBody />
      </div>
    </section>
  );
}
