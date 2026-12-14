"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Port of Framer's Ticker component.
 * speed = px/second, gap in px, direction left/right, edge fade (fadeWidth %).
 */
export function Ticker({
  children,
  speed = 50,
  gap = 12,
  direction = "left",
  fadeWidth = 60,
  className = "",
  hoverFactor = 1,
}: {
  children: ReactNode;
  speed?: number;
  gap?: number;
  direction?: "left" | "right";
  fadeWidth?: number;
  className?: string;
  hoverFactor?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.scrollWidth + gap));
    ro.observe(el);
    return () => ro.disconnect();
  }, [gap]);

  const duration = width ? width / speed : 0;
  // Framer fadeWidth is a percentage of the ticker width applied on each side.
  const mask = `linear-gradient(to right, transparent 0%, #000 ${fadeWidth / 2}%, #000 ${100 - fadeWidth / 2}%, transparent 100%)`;

  return (
    <div
      className={`group/ticker relative overflow-hidden ${className}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div
        className="flex w-max items-center"
        style={{
          gap,
          animationName: duration ? `ticker-${direction}` : undefined,
          animationDuration: duration ? `${duration}s` : undefined,
          animationTimingFunction: duration ? "linear" : undefined,
          animationIterationCount: duration ? "infinite" : undefined,
          ["--ticker-shift" as string]: `-${width}px`,
          animationPlayState: hoverFactor === 0 ? undefined : "running",
        }}
      >
        <div ref={ref} className="flex shrink-0 items-center" style={{ gap }}>
          {children}
        </div>
        <div className="flex shrink-0 items-center" style={{ gap }} aria-hidden>
          {children}
        </div>
        <div className="flex shrink-0 items-center" style={{ gap }} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
