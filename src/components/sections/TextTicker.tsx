"use client";

import { Ticker } from "@/components/fx/Ticker";

/** Framer "Text Section" (coHmpPQm7): faded "Contact Us •" marquee. */
export function TextTicker() {
  const item = (
    <div
      className="flex items-center gap-10 overflow-hidden"
      style={{
        maskImage: "linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 45%)",
        WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 45%)",
      }}
    >
      <h2
        className="t-h2-120 whitespace-nowrap"
        style={{
          backgroundImage: "linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 159%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        Contact Us
      </h2>
      <span className="h-3 w-3 shrink-0 rounded-full bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  );
  return (
    <section className="flex w-full max-w-[1920px] items-center justify-center overflow-hidden py-[13px]">
      <Ticker speed={50} gap={40} fadeWidth={25} className="h-[120px] w-full">
        {Array.from({ length: 6 }, (_, k) => (
          <div key={k}>{item}</div>
        ))}
      </Ticker>
    </section>
  );
}
