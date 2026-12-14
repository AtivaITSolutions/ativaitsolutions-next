import type { CSSProperties } from "react";

/**
 * Agenzo "text roll" hover used on buttons and nav links.
 * Framer stacks two copies of the label; on hover the stack shifts up so the
 * second copy replaces the first. `distance` = line height + gap between copies
 * (e.g. Header Nav 28px, Primary Button 29px, Pricing Button 44px).
 * Hover is driven by the nearest parent with the `group` class.
 */
export function RollText({
  children,
  lineHeight,
  distance,
  className = "",
  duration = 0.4,
  ease = "var(--ease-agenzo)",
  style,
}: {
  children: string;
  lineHeight: number;
  distance: number;
  className?: string;
  duration?: number;
  ease?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`relative block overflow-hidden ${className}`} style={{ height: lineHeight, ...style }}>
      <span
        className="flex flex-col items-center group-hover:[transform:translateY(var(--roll))]"
        style={{
          gap: distance - lineHeight,
          transition: `transform ${duration}s ${ease}`,
          ["--roll" as string]: `-${distance}px`,
        }}
      >
        <span className="block whitespace-nowrap">{children}</span>
        <span className="block whitespace-nowrap" aria-hidden>
          {children}
        </span>
      </span>
    </span>
  );
}
