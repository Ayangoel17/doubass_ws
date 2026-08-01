"use client";

import { motion } from "framer-motion";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const DEBTS = [
  { emoji: "🍫", label: "Brownie", meta: "principal + compound guilt" },
  { emoji: "🏠", label: "House Party", meta: "keys acquired, invite not issued" },
  { emoji: "✈️", label: "Flight Discount", meta: "corporate benefit, hoarded" },
  { emoji: "😂", label: "One proper reply", meta: "not 'hmm'. an actual reply." },
];

/** Outstanding Debts — the ledger. Status has never once changed. */
export function OutstandingDebts() {
  return (
    <Section id="debts">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>ledger</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Outstanding Debts
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-white/35">
            pending since college
          </p>
        </Reveal>

        <div className="mt-12 grid w-full max-w-3xl gap-4 sm:grid-cols-2">
          {DEBTS.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{
                duration: 0.65,
                delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="glass group flex items-center gap-4 p-5 text-left transition-colors hover:border-white/25"
            >
              <motion.span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl"
                whileHover={{ scale: 1.15, rotate: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
              >
                {d.emoji}
              </motion.span>
              <div className="min-w-0">
                <p className="text-[16px] font-medium text-white">{d.label}</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-white/30">
                  {d.meta}
                </p>
              </div>
              <span className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300/70">
                due
              </span>
            </motion.div>
          ))}
        </div>

        {/* status */}
        <Reveal delay={0.4}>
          <div className="glass-strong mt-10 flex flex-col items-center gap-2 px-8 py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
              status
            </p>
            <p className="flex items-baseline gap-1 text-2xl font-semibold tracking-tight text-white">
              Still Pending
              {/* the dots that will never resolve */}
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.15, 1, 0.15] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.22,
                  }}
                >
                  .
                </motion.span>
              ))}
            </p>
            <p className="mt-1 font-mono text-[11px] text-white/25">
              last payment received: never · collections: emotionally
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
