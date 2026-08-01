"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const LINES = [
  "Booting...",
  "Searching memory archive...",
  "Locating...",
  "Original_Anushka.exe",
];

/** Rotating status text under the progress bar. Purely for personality. */
const PHASES = [
  "decrypting",
  "dusting off 2018",
  "recovering dance moves",
  "ignoring gluten warnings",
  "indexing bad decisions",
  "reheating the hot chocolate",
];

/**
 * Black-screen boot sequence with typed log lines and a progress bar.
 * Resolves to "Archive Found" + Open Archive, then hands off to the site.
 */
export function BootScreen({ onOpen }: { onOpen: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [phase, setPhase] = useState(0);

  // Cycle the status label while the bar fills
  useEffect(() => {
    if (done) return;
    const t = window.setInterval(
      () => setPhase((p) => (p + 1) % PHASES.length),
      950
    );
    return () => window.clearInterval(t);
  }, [done]);

  // Reveal log lines one at a time
  useEffect(() => {
    if (visibleLines >= LINES.length) return;
    const t = window.setTimeout(() => setVisibleLines((n) => n + 1), 700);
    return () => window.clearTimeout(t);
  }, [visibleLines]);

  // Progress bar with slightly uneven, real-feeling increments
  useEffect(() => {
    if (done) return;
    const t = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        const step = p > 82 ? 1.1 : p > 55 ? 2.6 : 4.2;
        return Math.min(100, p + step * (0.6 + Math.random() * 0.9));
      });
    }, 90);
    return () => window.clearInterval(t);
  }, [done]);

  useEffect(() => {
    if (progress >= 100 && !done) {
      const t = window.setTimeout(() => setDone(true), 450);
      return () => window.clearTimeout(t);
    }
  }, [progress, done]);

  function handleOpen() {
    setLeaving(true);
    window.setTimeout(onOpen, 700);
  }

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black px-6"
          exit={{ opacity: 0, filter: "blur(14px)", scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* faint scanline texture */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)",
            }}
          />

          <div className="relative w-full max-w-md">
            <div className="space-y-2.5 font-mono text-[13px] leading-relaxed text-white/70 sm:text-sm">
              {LINES.slice(0, visibleLines).map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className={i === 3 ? "text-white" : undefined}
                >
                  <span className="mr-2 text-emerald-400/70">$</span>
                  {line}
                  {i === visibleLines - 1 && !done && (
                    <span className="ml-1 inline-block h-3.5 w-[7px] translate-y-[1px] bg-emerald-400 animate-blink" />
                  )}
                </motion.p>
              ))}
            </div>

            {/* progress */}
            <div className="mt-8">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                <span className="truncate">
                  {done ? "complete" : PHASES[phase]}
                </span>
                <span>{Math.floor(progress)}%</span>
              </div>
            </div>

            <AnimatePresence>
              {done && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-10 flex flex-col items-start gap-6"
                >
                  <div>
                    <p className="font-mono text-sm text-emerald-400">
                      ✅ Archive Found.
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white/30">
                      Factory Restore Required.
                    </p>
                  </div>
                  <Button variant="primary" size="lg" onClick={handleOpen}>
                    OPEN ARCHIVE
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
