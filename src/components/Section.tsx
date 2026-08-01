"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Center content vertically at full viewport height. */
  full?: boolean;
  /** Parallax strength in px for the inner content (0 disables). */
  parallax?: number;
}

/**
 * Standard section shell: full-bleed, centered container, scroll-linked
 * parallax + fade so every page reveals itself the same premium way.
 */
export function Section({
  id,
  children,
  className,
  full = true,
  parallax = 40,
}: SectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0, 1, 1, 0.15]
  );

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "relative z-10 flex w-full justify-center px-5 py-24 sm:px-8",
        full && "min-h-[100svh] items-center",
        className
      )}
    >
      <motion.div
        style={{ y: parallax ? y : undefined, opacity }}
        className="w-full max-w-5xl"
      >
        {children}
      </motion.div>
    </section>
  );
}

/** Fade-and-rise reveal for individual elements inside a section. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Small uppercase eyebrow label used above section headings. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/50 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]" />
        {children}
      </div>
    </Reveal>
  );
}
