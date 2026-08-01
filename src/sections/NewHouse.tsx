"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Home, PartyPopper, CalendarClock } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/** Adulting Level 2 — new house, conspicuously missing invite. */
export function NewHouse() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="new-house">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>adulting</Eyebrow>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ type: "spring", stiffness: 130, damping: 18 }}
          className="glass-strong relative w-full max-w-xl overflow-hidden p-7 text-left sm:p-9"
        >
          <div className="flex items-center gap-4">
            <motion.div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-cyan-300/20 to-violet-500/10 text-cyan-200"
              whileHover={{ rotate: -8, scale: 1.06 }}
              style={{ boxShadow: "0 0 40px -10px rgba(34,211,238,0.7)" }}
            >
              <Home className="h-6 w-6" />
            </motion.div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-200/70">
                Achievement unlocked
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Adulting Level 2
              </h2>
            </div>
          </div>

          <div className="hairline my-7" />

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  Acquired
                </p>
                <p className="mt-2 text-lg font-medium text-white">New House</p>
                <p className="mt-1 text-[13px] text-white/40">
                  Keys held. Rooms unknown.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-200/60">
                  Reward Pending
                </p>
                <p className="mt-2 text-lg font-medium text-white">
                  House Party
                </p>
                <p className="mt-1 text-[13px] text-white/40">
                  Status: suspiciously unscheduled.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.4}>
            <div className="mt-7 flex justify-center">
              <Button variant="glow" size="lg" onClick={() => setOpen(true)}>
                <CalendarClock className="h-4 w-4" />
                Schedule Party
              </Button>
            </div>
          </Reveal>
        </motion.div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[min(92vw,27rem)] text-center">
          <motion.div
            initial={{ scale: 0.6, rotate: -14, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 230, damping: 14 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-amber-300/25 bg-amber-300/10 text-amber-200"
          >
            <PartyPopper className="h-7 w-7" />
          </motion.div>

          <DialogTitle className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Scheduling failed.
          </DialogTitle>
          <DialogDescription className="mt-2 text-[15px] leading-relaxed text-white/60">
            Owner forgot to invite one important dumbass.
          </DialogDescription>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/25">
            guest list: incomplete · retry: whenever you&apos;re free
          </p>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
