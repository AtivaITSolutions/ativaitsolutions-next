"use client";

import { motion } from "motion/react";
import type { ElementType, ReactNode } from "react";

type Segment = { text: string; className?: string };

type Props = {
  as?: ElementType;
  className?: string;
  /** Plain string, or styled segments (Framer text runs). */
  children: string | Segment[];
  /** Framer textEffect.delay */
  delay?: number;
  /** Per-word stagger (Framer style.transition.delay) */
  stagger?: number;
  /**
   * When words animate in. "inView" (default) reveals on scroll into view;
   * "mount" reveals immediately on mount — use inside overlays/menus where the
   * element isn't reliably seen by the IntersectionObserver.
   */
  trigger?: "inView" | "mount";
};

/**
 * Framer Text Effect: tokenization "word", trigger "onInView".
 * Each word starts at opacity 0, y 50px, rotateX 20deg, skew 10deg/5deg,
 * and springs in (duration 1s, bounce 0.2).
 */
export function WordReveal({ as: Tag = "p", className, children, delay = 0.2, stagger = 0.05, trigger = "inView" }: Props) {
  const shown = { opacity: 1, y: 0, rotateX: 0, skewX: 0, skewY: 0 };
  const segments: Segment[] = typeof children === "string" ? [{ text: children }] : children;
  let index = 0;
  const nodes: ReactNode[] = [];
  segments.forEach((seg, s) => {
    // keep leading whitespace (Framer copy uses it for indentation)
    const lead = seg.text.match(/^\s+/)?.[0] ?? "";
    if (lead) nodes.push(<span key={`l${s}`} className="whitespace-pre">{lead}</span>);
    const words = seg.text.trim().split(/\s+/);
    words.forEach((w, i) => {
      const d = delay + index * stagger;
      index++;
      nodes.push(
        <motion.span
          key={`${s}-${i}`}
          className={`inline-block will-change-transform ${seg.className ?? ""}`}
          style={{ transformPerspective: 1200 }}
          initial={{ opacity: 0, y: 50, rotateX: 20, skewX: 10, skewY: 5 }}
          {...(trigger === "mount"
            ? { animate: shown }
            : { whileInView: shown, viewport: { once: true, amount: 0 } })}
          transition={{ type: "spring", duration: 1, bounce: 0.2, delay: d }}
        >
          {w}
        </motion.span>,
      );
      if (i < words.length - 1 || /\s$/.test(seg.text) || s < segments.length - 1) nodes.push(" ");
    });
  });
  return (
    <Tag className={className} aria-label={segments.map((s) => s.text.trim()).join(" ")}>
      <span aria-hidden>{nodes}</span>
    </Tag>
  );
}
