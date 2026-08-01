"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cookie, ReceiptText } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAchievements } from "@/components/achievements/AchievementProvider";

const LEDGER = [
  { label: "Principal", value: "One (1) Homemade Brownie" },
  { label: "Interest accumulated", value: "Extremely High" },
  { label: "Payment due", value: "Immediately." },
];

/** The oldest unpaid debt in the friendship. */
export function Brownie() {
  const [open, setOpen] = useState(false);
  const { unlock } = useAchievements();

  function bake() {
    unlock("brownie-debt-collector");
    setOpen(true);
  }

  return (
    <Section id="brownie">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>accounts receivable</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.7rem,5vw,3.1rem)]">
            Outstanding College Debt
          </h2>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 34, rotateX: 12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="glass-strong mt-11 w-full max-w-lg overflow-hidden p-0 text-left"
        >
          {/* receipt header */}
          <div className="flex items-center gap-2.5 border-b border-dashed border-white/15 px-6 py-4">
            <ReceiptText className="h-4 w-4 text-white/45" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              invoice · unpaid since college
            </span>
          </div>

          <div className="space-y-5 px-6 py-7">
            {LEDGER.map((row, i) => (
              <Reveal key={row.label} delay={0.15 + i * 0.12}>
                <div className="flex items-baseline justify-between gap-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                    {row.label}
                  </span>
                  <span
                    className={
                      i === 2
                        ? "text-right text-[15px] font-semibold text-rose-300"
                        : "text-right text-[15px] text-white/85"
                    }
                  >
                    {row.value}
                  </span>
                </div>
              </Reveal>
            ))}

            <div className="hairline my-1" />

            <Reveal delay={0.55}>
              <div className="flex items-baseline justify-between gap-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Total
                </span>
                <motion.span
                  className="text-xl font-semibold text-white"
                  animate={{ opacity: [1, 0.55, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity }}
                >
                  1 brownie + guilt
                </motion.span>
              </div>
            </Reveal>
          </div>

          {/* torn edge */}
          <div
            aria-hidden
            className="h-3 w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 6px -2px, transparent 6px, rgba(255,255,255,0.09) 7px)",
              backgroundSize: "12px 12px",
            }}
          />
        </motion.div>

        <Reveal delay={0.5} className="mt-10">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Button variant="glow" size="lg" onClick={bake}>
              <Cookie className="h-4 w-4" />
              Bake Brownie
            </Button>
          </motion.div>
        </Reveal>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[min(92vw,27rem)] text-center">
          <motion.div
            initial={{ scale: 0.6, rotate: 12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 230, damping: 14 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-amber-500/25 bg-amber-600/15 text-3xl"
          >
            🍫
          </motion.div>

          <DialogTitle className="mt-5 text-2xl font-semibold tracking-tight text-white">
            No excuses accepted.
          </DialogTitle>
          <DialogDescription className="mt-2 text-[15px] text-white/60">
            &quot;Oven is broken&quot; was rejected in 2021 and remains rejected.
          </DialogDescription>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/25">
            collections escalated · gluten-free version acceptable
          </p>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
