"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Plane, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

/** Final system readout — dot-leader style, mirrors the opening diagnostics. */
const STATUS = [
  { label: "Original Personality", value: "Protected.", tone: "good" },
  { label: "Drama", value: "Still Present.", tone: "wild" },
  { label: "Humour", value: "Recovered.", tone: "good" },
  { label: "Friendship", value: "Still Valid.", tone: "good" },
] as const;

const SIGN_OFF = [
  "Now go enjoy your life.",
  "Make brownies.",
  "Give the house party.",
  "Share the flight discounts.",
];

/** The ending. Confetti, a permanently pending discount, and a sign-off. */
export function Finale() {
  const [open, setOpen] = useState(false);

  const celebrate = useCallback(() => {
    const base = {
      spread: 78,
      ticks: 220,
      gravity: 0.9,
      scalar: 1.05,
      colors: ["#a78bfa", "#22d3ee", "#fb7185", "#fbbf24", "#ffffff"],
    };
    confetti({ ...base, particleCount: 90, origin: { x: 0.2, y: 0.75 }, angle: 60 });
    confetti({ ...base, particleCount: 90, origin: { x: 0.8, y: 0.75 }, angle: 120 });
    window.setTimeout(
      () =>
        confetti({
          ...base,
          particleCount: 130,
          spread: 120,
          startVelocity: 42,
          origin: { x: 0.5, y: 0.6 },
        }),
      220
    );
    window.setTimeout(() => setOpen(true), 620);
  }, []);

  return (
    <Section id="finale" className="pb-40">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>complete</Eyebrow>

        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,6vw,3.8rem)] leading-[1.04]">
            System Restore Complete.
          </h2>
        </Reveal>

        {/* status readout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong mt-11 w-full max-w-lg p-6 text-left sm:p-8"
        >
          <div className="space-y-4">
            {STATUS.map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.14, duration: 0.55 }}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                  {row.label}
                </span>
                <span
                  className={
                    row.tone === "wild"
                      ? "text-[17px] font-semibold text-amber-300"
                      : "text-[17px] font-semibold text-emerald-300"
                  }
                >
                  {row.value}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="hairline my-6" />

          <Reveal delay={0.5}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-200/80">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Friendship Day patch installed
            </div>
          </Reveal>
        </motion.div>

        {/* sign-off */}
        <div className="mt-14 flex max-w-lg flex-col gap-2.5">
          {SIGN_OFF.map((line, i) => (
            <Reveal key={line} delay={0.2 + i * 0.1}>
              <p className="text-balance text-[17px] leading-relaxed text-white/75 sm:text-lg">
                {line}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.7}>
          <p className="mt-10 text-balance text-[15px] leading-relaxed text-white/50">
            And for the love of God...
          </p>
        </Reveal>

        <Reveal delay={0.82}>
          <p className="mt-3 text-balance text-2xl font-semibold tracking-tight text-white sm:text-[2rem]">
            DON&apos;T SEND THOSE REELS AGAIN.
          </p>
        </Reveal>

        <Reveal delay={0.95}>
          <p className="mt-6 max-w-md text-balance text-[15px] italic leading-relaxed text-white/45">
            (Actually... keep sending them.
            <br />
            I&apos;ll complain every single time.)
          </p>
        </Reveal>

        <Reveal delay={1.05}>
          <p className="mt-9 font-mono text-[12px] tracking-[0.12em] text-white/55">
            — Your fellow dumbass
          </p>
        </Reveal>

        {/* the button that will never be approved */}
        <Reveal delay={1.2} className="mt-16">
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative inline-block"
          >
            <motion.span
              className="pointer-events-none absolute -inset-5 rounded-full bg-violet-500/25 blur-2xl"
              animate={{ opacity: [0.35, 0.85, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
            <Button variant="glow" size="xl" onClick={celebrate} className="relative">
              <Plane className="h-5 w-5" />
              Employee Flight Discount
            </Button>
          </motion.div>
        </Reveal>

        <Reveal delay={1.35}>
          <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.28em] text-white/20">
            built by an idiot · with an unreasonable number of components
          </p>
        </Reveal>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[min(92vw,26rem)] text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 15 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-white/10"
          >
            <motion.span
              animate={{ y: [0, -4, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Plane className="h-7 w-7 text-white/85" />
            </motion.span>
          </motion.div>

          <DialogTitle className="mt-5 text-2xl font-semibold tracking-tight text-white">
            Pending Approval 😂
          </DialogTitle>
          <DialogDescription className="mt-2 text-[15px] text-white/60">
            Request received. Processing time: indefinite.
          </DialogDescription>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/25">
            ticket #FD-2026 · assigned to: you
            <br />
            escalation path: bully her about it
          </p>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
