"use client";

import {
  Barbell,
  Baby,
  Car,
  DeviceMobile,
  Diamond,
  ForkKnife,
  Gift,
  Handbag,
  Headphones,
  Heartbeat,
  HouseLine,
  Lightning,
  PawPrint,
  ShoppingBag,
  Sparkle,
  Storefront,
  TShirt,
  Watch,
  type Icon,
  type IconWeight,
} from "@phosphor-icons/react";

/**
 * Maps the `icon` string on a SellerCategory (set in the CMS, e.g. "Diamond")
 * to a Phosphor icon. Unknown names fall back to ShoppingBag, so an editor can
 * type any value without breaking the page.
 */
const MAP: Record<string, Icon> = {
  Barbell,
  Baby,
  Car,
  DeviceMobile,
  Diamond,
  ForkKnife,
  Gift,
  Handbag,
  Headphones,
  Heartbeat,
  HouseLine,
  Lightning,
  PawPrint,
  ShoppingBag,
  Sparkle,
  Storefront,
  TShirt,
  Watch,
};

export function SellerCategoryIcon({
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
  const Cmp = (name && MAP[name]) || ShoppingBag;
  return <Cmp size={size} weight={weight} className={className} color={color} />;
}
