"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import { RotateCcw, ArrowDown } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { scrollToId } from "@/lib/utils";

/** Dot-leader status readout, terminal style. */
const STATUS: { label: string; value: string; tone: "bad" | "warn" }[] = [
  { label: "Stress", value: "High", tone: "bad" },
  { label: "Overthinking", value: "Enabled", tone: "bad" },
  { label: "Sleep", value: "Broken", tone: "bad" },
  { label: "Drama", value: "Unlimited", tone: "warn" },
];

const LEADER_WIDTH = 22;

/** Page 2 — the fake terminal + System Restore. */
export function FactoryRestore() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });

  const [checks, setChecks] = useState(0);
  const [restoring, setRestoring] = useState(false);
  const [restored, setRestored] = useState(false);

  // Tick the status lines in one at a time once the terminal is on screen
  useEffect(() => {
    if (!inView || checks >= STATUS.length) return;
    const t = window.setTimeout(() => setChecks((n) => n + 1), 480);
    return () => window.clearTimeout(t);
  }, [inView, checks]);

  function restore() {
    setRestoring(true);
    window.setTimeout(() => {
      setRestoring(false);
      setRestored(true);
    }, 1700);
  }

  return (
    <Section id="restore">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>diagnostics</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(2rem,6.5vw,3.75rem)]">
            System Restore
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 w-full max-w-2xl">
          <div ref={ref} className="glass-strong overflow-hidden p-0 text-left">
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[11px] tracking-wide text-white/40">
                original_anushka — restore.sh
              </span>
            </div>

            <div className="space-y-4 p-5 font-mono text-[12.5px] leading-relaxed sm:p-7 sm:text-sm">
              <p className="text-amber-300/90">⚠ SYSTEM WARNING</p>

              <div>
                <p className="text-white/40">Current Status</p>
                <ul className="mt-3 space-y-1.5">
                  {STATUS.map((s, i) => (
                    <AnimatePresence key={s.label}>
                      {i < checks && (
                        <motion.li
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35 }}
                          className="flex items-baseline gap-1 text-white/80"
                        >
                          <span>{s.label}</span>
                          <span
                            aria-hidden
                            className="shrink truncate text-white/20"
                          >
                            {".".repeat(
                              Math.max(3, LEADER_WIDTH - s.label.length)
                            )}
                          </span>
                          <span
                            className={
                              s.tone === "bad"
                                ? "text-rose-300"
                                : "text-amber-300"
                            }
                          >
                            {s.value}
                          </span>
                        </motion.li>
                      )}
                    </AnimatePresence>
                  ))}
                  {checks < STATUS.length && (
                    <li className="h-4">
                      <span className="inline-block h-3.5 w-[7px] bg-emerald-400 animate-blink" />
                    </li>
                  )}
                </ul>
              </div>

              <AnimatePresence>
                {checks >= STATUS.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div className="hairline my-5" />
                    <p className="text-white/40">Original Personality</p>
                    <p className="mt-1.5 text-xl font-semibold text-emerald-400">
                      Found.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* restore progress / result */}
              <AnimatePresence mode="wait">
                {restoring && (
                  <motion.div
                    key="bar"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pt-2"
                  >
                    <p className="mb-2 text-white/50">
                      Rolling back to factory settings...
                    </p>
                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-400 to-cyan-300"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.6, ease: "easeInOut" }}
                      />
                    </div>
                  </motion.div>
                )}
                {restored && (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-1 pt-2 text-emerald-400"
                  >
                    <p>✅ Restore complete.</p>
                    <p className="text-white/45">
                      Bugs kept intentionally. They&apos;re features.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3} className="mt-9">
          {!restored ? (
            <Button
              variant="glow"
              size="lg"
              onClick={restore}
              disabled={restoring || checks < STATUS.length}
            >
              <RotateCcw
                className={`h-4 w-4 ${restoring ? "animate-spin" : ""}`}
              />
              {restoring ? "Restoring..." : "Restore Factory Settings"}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToId("cant-steal")}
            >
              Continue
              <ArrowDown className="h-4 w-4" />
            </Button>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
