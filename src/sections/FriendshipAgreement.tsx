"use client";

import { motion } from "framer-motion";
import { ListChecks } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const TODO: { text: string; note?: string }[] = [
  { text: "Resume brownie production.", note: "Immediately. Gluten-free counts." },
  { text: "Give housewarming party.", note: "Guest list must contain one obvious name." },
  { text: "Share employee flight discounts.", note: "Solidarity with the unemployed-adjacent." },
  { text: "Continue dancing occasionally.", note: "Quality irrelevant. Frequency mandatory." },
  { text: "Stop disappearing randomly.", note: "A single 'alive' does the job." },
  { text: "Continue bullying me.", note: "Not optional. Load-bearing." },
  {
    text: "Please stop sending those emotionally damaging reels at 2 AM.",
    note: "Nobody expects this one to happen.",
  },
];

/** The Official Friendship Agreement. Legally worthless. Emotionally binding. */
export function FriendshipAgreement() {
  return (
    <Section id="agreement" full={false} className="py-28">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>legal</Eyebrow>
          <Reveal>
            <h2 className="headline max-w-2xl text-[clamp(1.7rem,5vw,3.1rem)] leading-[1.08]">
              Official Friendship Agreement
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-sm text-white/40">
              A to-do list. To be followed.
            </p>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="glass mt-12 w-full max-w-2xl overflow-hidden p-0"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.03] px-6 py-4">
            <ListChecks className="h-3.5 w-3.5 text-white/45" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
              to-do
            </span>
            <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
              0 / {TODO.length} done
            </span>
          </div>

          <div className="px-6 py-7 sm:px-8">
            <ul className="space-y-4">
              {TODO.map((c, i) => (
                <motion.li
                  key={c.text}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(i * 0.09, 0.55),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-start gap-3.5"
                >
                  <span className="relative mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-emerald-400/40 bg-emerald-400/10">
                    <svg viewBox="0 0 24 24" className="h-4 w-4">
                      <motion.path
                        d="M5 12.5l4.5 4.5L19 7"
                        fill="none"
                        stroke="rgb(52,211,153)"
                        strokeWidth={2.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: Math.min(i * 0.09, 0.55) + 0.15,
                          ease: "easeOut",
                        }}
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[15px] leading-relaxed text-white/85 transition-colors group-hover:text-white sm:text-base">
                      {c.text}
                    </p>
                    {c.note && (
                      <p className="mt-1 text-[13px] italic text-white/35">
                        {c.note}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>

            <div className="hairline my-7" />

            <Reveal delay={0.4}>
              <p className="text-center font-mono text-[11px] leading-relaxed text-white/25">
                no deadlines · no reminders · list stays open
              </p>
            </Reveal>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
