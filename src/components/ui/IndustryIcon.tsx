"use client";

import {
  Bank,
  Buildings,
  Car,
  Circuitry,
  Code,
  Confetti,
  Cpu,
  Factory,
  ForkKnife,
  GraduationCap,
  Handbag,
  Headset,
  Heartbeat,
  Robot,
  ShoppingCart,
  Storefront,
  type Icon,
  type IconWeight,
} from "@phosphor-icons/react";

/**
 * Maps the `icon` string on an Industry (set in the CMS, e.g. "Factory") to a
 * Phosphor icon. Unknown names fall back to Buildings, so an editor can type any
 * value without breaking the page.
 */
const MAP: Record<string, Icon> = {
  Bank,
  Buildings,
  Car,
  Circuitry,
  Code,
  Confetti,
  Cpu,
  Factory,
  ForkKnife,
  GraduationCap,
  Handbag,
  Headset,
  Heartbeat,
  Robot,
  ShoppingCart,
  Storefront,
};

export function IndustryIcon({
  name,
  size = 28,
  weight = "regular",
  className,
  color,
}: {
  name?: string | null;
  size?: number;
  weight?: IconWeight;
  className?: string;
  color?: string;
}) {
  const Cmp = (name && MAP[name]) || Buildings;
  return <Cmp size={size} weight={weight} className={className} color={color} />;
}
