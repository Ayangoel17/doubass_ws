"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface MeterProps {
  label: string;
  /** Display value — "100%", "Infinite", "Loading..." */
  value: string;
  /** Bar fill 0–100. Ignored when `marquee` is set. */
  pct?: number;
  /** Endless scrolling bar, for values that don't have a number. */
  marquee?: boolean;
  tone?: "good" | "warn" | "bad" | "wild";
  delay?: number;
}

const TONES: Record<NonNullable<MeterProps["tone"]>, string> = {
  good: "from-emerald-400 to-cyan-300",
  warn: "from-amber-300 to-orange-400",
  bad: "from-rose-400 to-fuchsia-400",
  wild: "from-violet-400 via-fuchsia-400 to-cyan-300",
};

/** Labelled progress meter with a scroll-triggered fill. */
export function Meter({
  label,
  value,
  pct = 0,
  marquee,
  tone = "good",
  delay = 0,
}: MeterProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[15px] text-white/80">{label}</span>
        <span
          className={cn(
            "font-mono text-[13px]",
            tone === "bad" ? "text-rose-300" : "text-white/55"
          )}
        >
          {value}
        </span>
      </div>

      <div className="mt-2.5 h-[5px] w-full overflow-hidden rounded-full bg-white/[0.07]">
        {marquee ? (
          <motion.div
            className={cn(
              "h-full w-1/3 rounded-full bg-gradient-to-r",
              TONES[tone]
            )}
            animate={{ x: ["-110%", "330%"] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          />
        ) : (
          <motion.div
            className={cn(
              "h-full rounded-full bg-gradient-to-r",
              TONES[tone]
            )}
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </div>
    </div>
  );
}
