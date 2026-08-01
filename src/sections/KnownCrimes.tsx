"use client";

import { motion } from "framer-motion";
import { Fingerprint, Gavel } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const CHARGES = [
  { text: "Gluten intolerance", note: "Aggravated. Repeat offender since birth." },
  { text: "Slow reply syndrome", note: "Blue tick at 11:04. Reply at 19:47." },
  { text: "Outstanding brownie debt", note: "Unpaid since college. See ledger." },
  { text: "House party still pending", note: "Keys acquired. Invite: not issued." },
  {
    text: "Employee flight discount not shared",
    note: "Withholding of corporate benefits from the poor.",
  },
  {
    text: "Emotional reel terrorism",
    note: "Deployment window: 2 AM. No warning given.",
  },
];

/** Known Crimes — a charge sheet with exactly one possible sentence. */
export function KnownCrimes() {
  return (
    <Section id="crimes" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>public record</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Known Crimes
          </h2>
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong mx-auto mt-12 w-full max-w-2xl overflow-hidden p-0 text-left"
      >
        {/* file header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-6 py-4">
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
            <Fingerprint className="h-3.5 w-3.5" />
            charge sheet
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-300/70">
            case no. FRND-2018-∞
          </span>
        </div>

        <div className="px-6 py-7 sm:px-8">
          {/* accused */}
          <div className="flex items-center gap-5">
            <div className="grid h-16 w-14 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-2xl">
              🫠
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                accused
              </p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-white">
                Anushka
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-white/30">
                alias: dumbass · known associate: one (1) idiot with a laptop
              </p>
            </div>
          </div>

          <div className="hairline my-7" />

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
            charges
          </p>

          <ul className="mt-4 space-y-3">
            {CHARGES.map((c, i) => (
              <motion.li
                key={c.text}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.09, 0.55) }}
                whileHover={{ x: 4 }}
                className="group flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors hover:border-rose-300/25 hover:bg-rose-500/[0.06]"
              >
                <span className="mt-0.5 shrink-0 text-emerald-400">✔</span>
                <div className="min-w-0">
                  <p className="text-[15px] text-white/85">{c.text}</p>
                  <p className="mt-0.5 text-[12.5px] text-white/35">{c.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="hairline my-7" />

          {/* verdict */}
          <Reveal delay={0.35}>
            <div className="flex items-start gap-4 rounded-2xl border border-rose-400/25 bg-rose-500/[0.08] px-5 py-5">
              <Gavel className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-200/70">
                  punishment
                </p>
                <p className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                  Lifetime block.
                </p>
                <p className="mt-1 text-[13px] text-white/40">
                  Sentence already carried out. By the accused. On the
                  complainant. Repeatedly.
                </p>

                {/* the block that never actually holds */}
                <div className="mt-4 space-y-1.5 font-mono text-[11px] text-white/30">
                  <p>
                    <span className="text-rose-300/70">›</span> blocked ·
                    unblocked · blocked again
                  </p>
                  <p>
                    <span className="text-rose-300/70">›</span> duration
                    achieved: 4 hours (personal best)
                  </p>
                  <p>
                    <span className="text-emerald-300/70">›</span> current
                    status: unblocked, obviously
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="mt-6 font-mono text-[11px] text-white/25">
            plea entered: &quot;haan dekhte hain&quot; · plea rejected
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
