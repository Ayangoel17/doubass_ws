"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { AlertTriangle, Instagram, Trees } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const TOTAL_BLOCKS = 10;

/** Emergency Warning — the 2 AM reel hazard notice. */
export function EmergencyWarning() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [blocks, setBlocks] = useState(0);

  // Fill the block meter one glyph at a time, terminal style
  useEffect(() => {
    if (!inView || blocks >= TOTAL_BLOCKS) return;
    const t = window.setTimeout(() => setBlocks((b) => b + 1), 110);
    return () => window.clearTimeout(t);
  }, [inView, blocks]);

  return (
    <Section id="reel-warning">
      <div ref={ref} className="flex flex-col items-center text-center">
        <Eyebrow>hazard notice</Eyebrow>

        <Reveal>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-4 py-1.5">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
            </motion.span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-200/80">
              level 5 · unavoidable
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Emergency Warning
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-5 max-w-md text-balance text-[15px] leading-relaxed text-white/55">
            Whenever an Instagram reel arrives from this user...
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong mt-11 w-full max-w-xl overflow-hidden p-0 text-left"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.03] px-5 py-3">
            <Instagram className="h-3.5 w-3.5 text-fuchsia-300/80" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
              incoming · 2:14 am · no caption
            </span>
          </div>

          <div className="px-6 py-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Probability of overthinking
            </p>

            {/* block meter */}
            <div className="mt-4 flex items-center gap-3">
              <div
                className="flex gap-[3px] font-mono text-2xl leading-none sm:text-3xl"
                aria-hidden
              >
                {Array.from({ length: TOTAL_BLOCKS }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0.08, scale: 0.85 }}
                    animate={
                      i < blocks
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0.08, scale: 0.85 }
                    }
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={
                      i < blocks
                        ? i > 7
                          ? "text-rose-400"
                          : "text-amber-300"
                        : "text-white"
                    }
                  >
                    █
                  </motion.span>
                ))}
              </div>
              <span className="ml-auto text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                99<span className="text-lg text-white/40">%</span>
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-white/25">
              remaining 1% reserved for nights you fall asleep first
            </p>

            <div className="hairline my-7" />

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Recommended action
            </p>

            <div className="mt-4 space-y-2.5">
              {[
                { icon: Instagram, text: "Close Instagram." },
                { icon: Trees, text: "Go touch grass." },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.text}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.5 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-white/45" />
                    <span className="text-[15px] text-white/85">
                      {step.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <Reveal delay={0.5}>
              <p className="mt-5 text-center text-[15px] italic text-rose-200/70">
                Fails every time.
              </p>
            </Reveal>
          </div>

          <div className="border-t border-white/10 bg-white/[0.02] px-6 py-3.5">
            <p className="font-mono text-[11px] text-white/25">
              mitigation attempted: 41 · successful: 0 · will try again tonight
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
