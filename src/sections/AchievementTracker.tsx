"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Lock, Plane } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import {
  ACHIEVEMENTS,
  useAchievements,
  type AchievementId,
} from "@/components/achievements/AchievementProvider";

const COMPLETED = [
  { value: "Engineering", note: "Barely. Legally. Counts.", pct: 100 },
  { value: "Corporate life", note: "Badge acquired. Soul negotiable.", pct: 100 },
  { value: "Adulting (barely)", note: "Rent paid. Plants dying.", pct: 61 },
];

const TITLES = ["Professional Dumbass", "Certified Menace", "Canteen Legend"];

/** Achievement Tracker — public trophies plus live hidden-achievement progress. */
export function AchievementTracker() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-25% 0px" });
  const [ping, setPing] = useState(false);
  const { unlocked } = useAchievements();

  useEffect(() => {
    if (inView) {
      const t = window.setTimeout(() => setPing(true), 400);
      return () => window.clearTimeout(t);
    }
  }, [inView]);

  const hiddenIds = Object.keys(ACHIEVEMENTS) as AchievementId[];

  return (
    <Section id="achievements" full={false} className="py-28">
      <div ref={ref} className="flex flex-col items-center text-center">
        <Eyebrow>trophy case</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Achievement Tracker
          </h2>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 20, scale: 0.93 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ type: "spring", stiffness: 120, damping: 17 }}
          className="glass-strong relative mt-11 w-full max-w-xl overflow-hidden p-7 text-left sm:p-9"
        >
          {ping && (
            <motion.span
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent"
              initial={{ x: "-120%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          )}

          <div className="flex items-center gap-4">
            <motion.div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-amber-300/30 bg-gradient-to-br from-amber-300/25 to-amber-500/10 text-amber-200"
              animate={ping ? { rotate: [0, -12, 10, 0], scale: [1, 1.15, 1] } : {}}
              transition={{ duration: 0.8 }}
              style={{ boxShadow: "0 0 40px -8px rgba(251,191,36,0.6)" }}
            >
              <Trophy className="h-6 w-6" />
            </motion.div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-200/70">
                Achievement unlocked
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Professional Menace
              </h3>
            </div>
          </div>

          {/* earned titles */}
          <div className="mt-5 flex flex-wrap gap-2">
            {TITLES.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50"
              >
                {t}
              </motion.span>
            ))}
          </div>

          <div className="hairline my-7" />

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
            Completed
          </p>

          <div className="mt-5 space-y-6">
            {COMPLETED.map((row, i) => (
              <Reveal key={row.value} delay={0.15 + i * 0.12}>
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[16px] font-medium text-white/90">
                      {row.value}
                    </span>
                    <span className="font-mono text-[10px] text-white/30">
                      {row.pct}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-white/35">{row.note}</p>
                  <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      className={
                        row.pct === 100
                          ? "h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300"
                          : "h-full rounded-full bg-gradient-to-r from-amber-300 to-orange-400"
                      }
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.pct}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: 0.3 + i * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="hairline my-7" />

          {/* next up */}
          <Reveal delay={0.4}>
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5">
              <motion.span
                animate={{ y: [0, -3, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Plane className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
              </motion.span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  next achievement
                </p>
                <p className="mt-1.5 text-lg font-semibold text-white">
                  Share Flight Discount
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  reward
                </p>
                <p className="mt-1 text-[15px] text-emerald-200/90">
                  One less lecture.
                </p>
              </div>
            </div>
          </Reveal>

          {/* live hidden achievements */}
          <Reveal delay={0.5}>
            <div className="mt-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                hidden · {unlocked.length}/{hiddenIds.length} found
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {hiddenIds.map((id) => {
                  const got = unlocked.includes(id);
                  return (
                    <motion.span
                      key={id}
                      animate={got ? { scale: [1, 1.12, 1] } : {}}
                      transition={{ duration: 0.5 }}
                      title={got ? ACHIEVEMENTS[id].description : "Locked"}
                      className={
                        got
                          ? "inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.09] px-3 py-1.5 text-[12px] text-white/80"
                          : "inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.02] px-3 py-1.5 text-[12px] text-white/25"
                      }
                    >
                      {got ? (
                        <>
                          <span>{ACHIEVEMENTS[id].icon}</span>
                          {ACHIEVEMENTS[id].title}
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3" />
                          ???
                        </>
                      )}
                    </motion.span>
                  );
                })}
              </div>
              <p className="mt-3 font-mono text-[10px] text-white/20">
                hint: this page has more buttons than it needs. also, try typing.
              </p>
            </div>
          </Reveal>
        </motion.div>
      </div>
    </Section>
  );
}
