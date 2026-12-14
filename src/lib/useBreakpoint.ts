"use client";

import { useSyncExternalStore } from "react";

export type Breakpoint = "phone" | "tablet" | "desktop";

/** Framer breakpoints: phone < 810, tablet 810–1439.98, desktop ≥ 1440. */
function read(): Breakpoint {
  const w = window.innerWidth;
  return w >= 1440 ? "desktop" : w >= 810 ? "tablet" : "phone";
}

function subscribe(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

export function useBreakpoint(): Breakpoint {
  return useSyncExternalStore(subscribe, read, () => "desktop");
}
