"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2, ShieldAlert } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { randInt } from "@/lib/utils";
import { useAchievements } from "@/components/achievements/AchievementProvider";

/** Escalating taunts as the button keeps escaping. */
const TAUNTS = [
  "Nice try.",
  "Not today.",
  "Still no.",
  "You're getting slower.",
  "This is embarrassing for both of us.",
  "Genuinely impressive persistence.",
  "Okay. Enough.",
];

const MAX_ATTEMPTS = 7;

/** Page 10 — the delete button that refuses to be clicked. */
export function DeletePersonality() {
  const zoneRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const { unlock } = useAchievements();

  const escape = useCallback(() => {
    if (open) return;
    const next = attempts + 1;
    setAttempts(next);

    if (next >= MAX_ATTEMPTS) {
      setPos({ x: 0, y: 0 });
      unlock("persistent-deleter");
      window.setTimeout(() => setOpen(true), 220);
      return;
    }

    const zone = zoneRef.current;
    if (!zone) return;
    const w = zone.clientWidth;
    const h = zone.clientHeight;
    // Keep the button fully inside the zone, and always jump a visible distance.
    const maxX = Math.max(40, w / 2 - 130);
    const maxY = Math.max(30, h / 2 - 45);
    let x = randInt(-maxX, maxX);
    let y = randInt(-maxY, maxY);
    if (Math.hypot(x - pos.x, y - pos.y) < 90) {
      x = -x;
      y = -y;
    }
    setPos({ x, y });
  }, [attempts, open, pos.x, pos.y, unlock]);

  function reset() {
    setOpen(false);
    setAttempts(0);
    setPos({ x: 0, y: 0 });
  }

  return (
    <Section id="delete" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>danger zone</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Delete Original Anushka
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-md text-sm text-white/40">
            Go ahead. Uninstall the personality. See what happens.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 w-full">
          <div
            ref={zoneRef}
            className="glass relative flex h-[22rem] w-full items-center justify-center overflow-hidden border-dashed border-rose-400/20 sm:h-[24rem]"
          >
            {/* danger grid */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(251,113,133,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(251,113,133,0.35) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />

            <motion.div
              animate={{ x: pos.x, y: pos.y }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="absolute"
            >
              <Button
                variant="danger"
                size="lg"
                onPointerEnter={escape}
                onPointerDown={(e) => {
                  e.preventDefault();
                  escape();
                }}
                onClick={escape}
                onFocus={escape}
                className="whitespace-nowrap"
              >
                <Trash2 className="h-4 w-4" />
                Delete Original Personality
              </Button>
            </motion.div>

            <AnimatePresence mode="wait">
              {attempts > 0 && !open && (
                <motion.p
                  key={attempts}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute bottom-5 font-mono text-[11px] uppercase tracking-[0.22em] text-rose-200/50"
                >
                  {TAUNTS[Math.min(attempts - 1, TAUNTS.length - 1)]} ·{" "}
                  {attempts}/{MAX_ATTEMPTS}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : reset())}>
        <DialogContent className="w-[min(92vw,28rem)] text-center" hideClose>
          <motion.div
            initial={{ scale: 0.7, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-200"
          >
            <ShieldAlert className="h-7 w-7" />
          </motion.div>

          <DialogTitle className="mt-5 text-2xl font-semibold tracking-tight text-white">
            Access Denied.
          </DialogTitle>
          <DialogDescription className="mt-2 text-[15px] text-white/60">
            Original Version Protected. 😂
          </DialogDescription>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/25">
            error 403 · personality is read-only
            <br />
            attempts logged: {attempts}
          </p>

          <Button variant="glass" className="mt-7" onClick={reset}>
            Fine. Keep her.
          </Button>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
