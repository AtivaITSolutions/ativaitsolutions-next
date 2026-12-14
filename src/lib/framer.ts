/**
 * Helpers that translate Framer values into web values.
 */

/** Framer asset id -> public framerusercontent.com URL. */
export function img(id: string) {
  return `https://framerusercontent.com/images/${id}`;
}

export function asset(id: string) {
  return `https://framerusercontent.com/assets/${id}`;
}

/** Framer cubic-bezier easings used in the Agenzo template. */
export const ease = {
  framer: [0.44, 0, 0.56, 1] as const,
  agenzo: [1, 0.06, 0.37, 0.82] as const,
  reveal: [0.68, 0, 0.16, 0.97] as const,
  slideIn: [0.68, 0, 0, 0.99] as const,
  card: [0.87, -0.01, 0, 0.99] as const,
  project: [0.68, 0, 0.22, 0.83] as const,
  linear: [0, 0, 1, 1] as const,
};

/** Framer "spring with duration + bounce". */
export const springDB = (duration: number, bounce: number, delay = 0) => ({
  type: "spring" as const,
  duration,
  bounce,
  delay,
});

/** Framer "spring with stiffness/damping/mass". */
export const springPhys = (stiffness: number, damping: number, mass: number, delay = 0) => ({
  type: "spring" as const,
  stiffness,
  damping,
  mass,
  delay,
});

export const tween = (e: readonly number[], duration: number, delay = 0) => ({
  type: "tween" as const,
  ease: e as [number, number, number, number],
  duration,
  delay,
});
