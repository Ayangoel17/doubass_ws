"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { CloudRain, Car, Zap, Drama, Compass, RefreshCw } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { useAchievements } from "@/components/achievements/AchievementProvider";
import { randInt } from "@/lib/utils";

const EFFECTS = [
  { icon: CloudRain, label: "Rain", note: "Within the hour. Every time." },
  { icon: Car, label: "Traffic", note: "Maps says 20 min. Maps is lying." },
  { icon: Zap, label: "Emotional damage", note: "Self-inflicted, mostly." },
  { icon: Drama, label: "Random drama", note: "Source unidentified. Always present." },
  { icon: Compass, label: "Adventures", note: "Unplanned. The only good part." },
];

/** Delhi Incident Report — correlation is not causation, but it's close. */
export function DelhiIncident() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [chaos, setChaos] = useState(0);
  const [runs, setRuns] = useState(0);
  const { unlock } = useAchievements();

  // Count the probability up to 97% the first time it scrolls into view
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, 97, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setChaos(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView]);

  /** Re-roll the simulation. It never meaningfully improves. */
  function rerun() {
    const target = randInt(94, 99);
    setRuns((r) => r + 1);
    unlock("delhi-disaster-dlc");
    animate(chaos, target, {
      duration: 0.9,
      onUpdate: (v) => setChaos(Math.round(v)),
    });
  }

  return (
    <Section id="delhi" full={false} className="py-28">
      <div ref={ref} className="flex flex-col items-center text-center">
        <Eyebrow>field study</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.8rem,5.2vw,3.2rem)]">
            Delhi Incident Report
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 text-sm text-white/40">
            Whenever Ayan visits Delhi
          </p>
        </Reveal>

        <div className="mt-12 grid w-full gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          {/* PROBABILITY */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass flex flex-col items-center justify-center p-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Probability of chaos
            </p>

            <div className="relative mt-5">
              {/* radial dial */}
              <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="7"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="url(#chaosGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - chaos / 100)}
                />
                <defs>
                  <linearGradient id="chaosGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <span className="text-4xl font-semibold tracking-tight text-white">
                  {chaos}
                  <span className="text-xl text-white/40">%</span>
                </span>
              </div>
            </div>

            <Button
              variant="glass"
              size="sm"
              className="mt-6"
              onClick={rerun}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Re-run simulation
            </Button>
            {runs > 0 && (
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
                {runs} run{runs > 1 ? "s" : ""} · same conclusion
              </p>
            )}
          </motion.div>

          {/* OBSERVED EFFECTS */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="glass p-7 text-left"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Observed behaviour
            </p>

            <ul className="mt-5 space-y-2.5">
              {EFFECTS.map((e, i) => {
                const Icon = e.icon;
                return (
                  <motion.li
                    key={e.label}
                    initial={{ opacity: 0, scale: 0.96, x: -8 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.09, duration: 0.45 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    <span className="shrink-0 text-emerald-400">✔</span>
                    <Icon className="h-4 w-4 shrink-0 text-amber-300/80" />
                    <span className="text-[14px] text-white/80">{e.label}</span>
                    <span className="ml-auto hidden truncate font-mono text-[10px] text-white/25 sm:block">
                      {e.note}
                    </span>
                  </motion.li>
                );
              })}
            </ul>

            <div className="hairline my-6" />

            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Conclusion
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              Recommend continuing Delhi visits anyway.
            </p>
            <p className="mt-1 text-[13px] text-white/35">
              The chaos is, statistically, the best part.
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
