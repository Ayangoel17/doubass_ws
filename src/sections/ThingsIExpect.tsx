"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { cn } from "@/lib/utils";

const ITEMS = [
  { text: "House Party.", emoji: "🏠" },
  { text: "Brownie.", emoji: "🍫" },
  { text: "Flight Discount.", emoji: "✈️" },
  { text: "Reply Occasionally.", emoji: "💬" },
  { text: "Dance Again.", emoji: "💃" },
  { text: "Maximum Happiness.", emoji: "🌞" },
  { text: "Minimum Sadness.", emoji: "🌑" },
];

/** A checklist you can actually tick. Purely for the satisfying animation. */
export function ThingsIExpect() {
  const [checked, setChecked] = useState<number[]>([]);

  function toggle(i: number) {
    setChecked((prev) =>
      prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]
    );
  }

  const allDone = checked.length === ITEMS.length;

  return (
    <Section id="expectations" full={false} className="py-28">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>wishlist</Eyebrow>
          <Reveal>
            <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
              Things I Expect
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-sm text-white/40">
              Tick them if you like. Nothing is tracked. Nothing is due.
            </p>
          </Reveal>
        </div>

        <div className="glass mt-12 w-full max-w-2xl p-4 sm:p-6">
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {ITEMS.map((item, i) => {
              const on = checked.includes(i);
              return (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.5) }}
                >
                  <button
                    onClick={() => toggle(i)}
                    className={cn(
                      "group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300",
                      on
                        ? "border-emerald-400/30 bg-emerald-400/[0.08]"
                        : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-md border transition-colors",
                        on
                          ? "border-emerald-400/50 bg-emerald-400/15"
                          : "border-white/20"
                      )}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4">
                        <motion.path
                          d="M5 12.5l4.5 4.5L19 7"
                          fill="none"
                          stroke="rgb(52,211,153)"
                          strokeWidth={2.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={false}
                          animate={{ pathLength: on ? 1 : 0 }}
                          transition={{ duration: 0.35, ease: "easeOut" }}
                        />
                      </svg>
                    </span>

                    <motion.span
                      className="text-lg"
                      animate={on ? { scale: [1, 1.35, 1], rotate: [0, -10, 0] } : {}}
                      transition={{ duration: 0.45 }}
                    >
                      {item.emoji}
                    </motion.span>

                    <span
                      className={cn(
                        "text-[15px] transition-colors",
                        on ? "text-white" : "text-white/70 group-hover:text-white/90"
                      )}
                    >
                      {item.text}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <motion.p
            animate={{ opacity: allDone ? 1 : 0.35 }}
            className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-white/40"
          >
            {allDone
              ? "list complete · unrealistic · perfect"
              : `${checked.length}/${ITEMS.length} acknowledged`}
          </motion.p>
        </div>
      </div>
    </Section>
  );
}
