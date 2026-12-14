"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";

/**
 * Port of Framer's "Animated Number Counter": counts start → end when in view,
 * spring 2s / bounce 0. Uses tabular numbers like the original font settings.
 */
export function Counter({
  start,
  end,
  suffix = "",
  prefix = "",
  as: Tag = "p",
  className = "",
  style,
  duration = 2,
}: {
  start: number;
  end: number;
  suffix?: string;
  prefix?: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(start, end, {
      type: "spring",
      duration,
      bounce: 0,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, start, end, duration]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums slashed-zero", ...style }}
    >
      {prefix}
      {value}
      {suffix}
    </Tag>
  );
}
