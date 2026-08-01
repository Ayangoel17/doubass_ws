import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind-aware className joiner (shadcn/ui convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Inclusive random integer in [min, max]. */
export function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Pick a random item from a list, avoiding `avoid` when possible. */
export function pickRandom<T>(items: T[], avoid?: T): T {
  if (items.length === 0) throw new Error("pickRandom: empty list");
  if (items.length === 1) return items[0];
  let choice = items[randInt(0, items.length - 1)];
  let guard = 0;
  while (avoid !== undefined && choice === avoid && guard++ < 12) {
    choice = items[randInt(0, items.length - 1)];
  }
  return choice;
}

/** Smoothly scroll to an element id (routes through Lenis when it's active). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = typeof window !== "undefined" ? window.__lenis : undefined;
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: 1.4 });
    return;
  }
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
