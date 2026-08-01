"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Shuffle } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/MediaFrame";
import {
  INSIDE_JOKES,
  MEMORIES,
  RANDOM_MESSAGES,
  type Memory,
} from "@/data/memories";
import { pickRandom } from "@/lib/utils";
import { useAchievements } from "@/components/achievements/AchievementProvider";

type Draw =
  | { type: "memory"; memory: Memory; key: string }
  | { type: "text"; text: string; label: string; key: string };

/**
 * Page 8 — Emergency Button. Every press pulls a random memory or inside joke.
 * Never repeats the same draw twice in a row.
 */
export function Emergency() {
  const [draw, setDraw] = useState<Draw | null>(null);
  const [count, setCount] = useState(0);
  const { unlock } = useAchievements();

  const pull = useCallback(() => {
    const n = count + 1;
    setCount(n);
    if (n >= 10) unlock("emergency-responder");

    // ~60% media, ~20% inside joke, ~20% message — visual but unpredictable.
    const roll = Math.random();
    if (roll < 0.6) {
      const prev = draw?.type === "memory" ? draw.memory : undefined;
      const memory = pickRandom(MEMORIES, prev);
      setDraw({ type: "memory", memory, key: `${memory.id}-${n}` });
      return;
    }

    const pool = roll < 0.8 ? INSIDE_JOKES : RANDOM_MESSAGES;
    const label = roll < 0.8 ? "inside joke · restored" : "reminder · unsolicited";
    const prev = draw?.type === "text" ? draw.text : undefined;
    setDraw({
      type: "text",
      text: pickRandom(pool, prev),
      label,
      key: `text-${n}`,
    });
  }, [count, draw, unlock]);

  return (
    <Section id="emergency" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>break glass</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Emergency Button
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-md text-sm text-white/40">
            For bad days, boring meetings, and standups that could have been a
            message. Press as many times as required.
          </p>
        </Reveal>

        <Reveal delay={0.22} className="mt-12">
          <motion.div
            className="relative inline-block"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            {/* halo */}
            <motion.span
              className="pointer-events-none absolute -inset-6 rounded-full bg-rose-500/25 blur-2xl"
              animate={{ opacity: [0.35, 0.8, 0.35], scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <Button
              variant="glow"
              size="xl"
              onClick={pull}
              className="relative border-rose-300/30 from-rose-500/30 via-fuchsia-500/25 to-amber-400/25 px-14 text-lg"
            >
              <Sparkles className="h-5 w-5" />
              Feeling Lost?
            </Button>
          </motion.div>
        </Reveal>

        {count > 0 && (
          <Reveal delay={0}>
            <p className="mt-5 font-mono text-[11px] tracking-widest text-white/25">
              {count} recovered ·{" "}
              {count > 14
                ? "you have done zero work today"
                : count > 9
                  ? "this is now your whole personality"
                  : count > 5
                    ? "okay you're enjoying this"
                    : "keep going"}
            </p>
          </Reveal>
        )}

        {/* result */}
        <div className="mt-10 flex min-h-[22rem] w-full max-w-md items-center justify-center">
          <AnimatePresence mode="wait">
            {!draw && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="glass flex h-72 w-full items-center justify-center border-dashed"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/25">
                  awaiting emergency
                </p>
              </motion.div>
            )}

            {draw?.type === "memory" && (
              <motion.div
                key={draw.key}
                initial={{ opacity: 0, y: 30, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: draw.memory.tilt, scale: 1 }}
                exit={{ opacity: 0, y: -24, rotate: 8, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="w-full max-w-[19rem] rounded-[14px] bg-gradient-to-b from-[#f7f6f2] to-[#e9e7e0] p-2.5 pb-12 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.95)]"
              >
                <div className="overflow-hidden rounded-[6px] bg-black">
                  <MediaFrame memory={draw.memory} />
                </div>
                <p className="mt-3 px-2 text-center text-[13px] font-medium text-ink-900/80">
                  {draw.memory.caption}
                </p>
              </motion.div>
            )}

            {draw?.type === "text" && (
              <motion.div
                key={draw.key}
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="glass-strong flex w-full flex-col items-center gap-4 px-7 py-12"
              >
                <Shuffle className="h-5 w-5 text-white/35" />
                <p className="text-balance text-lg leading-relaxed text-white/85">
                  {draw.text}
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/25">
                  {draw.label}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
