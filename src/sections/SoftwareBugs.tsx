"use client";

import { motion } from "framer-motion";
import { Bug, Sparkles, Terminal } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const BUGS = [
  { name: "Gluten", note: "Known incompatibility. Unpatched since birth." },
  { name: "Reply speed", note: "Timeout exceeded. Repeatedly." },
  { name: "Healthy sleep schedule", note: "Module not found." },
  {
    name: 'Saying "haan dekhte hain"',
    note: "Returns true. Executes nothing. Known since 2019.",
  },
];

const FEATURES = [
  { name: "Funny", note: "Ships enabled. No config required." },
  { name: "Caring", note: "Runs in the background. Denies running at all." },
  { name: "Professional Dumbass", note: "Certified. Peer reviewed. By me." },
  {
    name: "Can bully people professionally",
    note: "Enterprise grade. Zero downtime since 2018.",
  },
];

/** Software Bugs — the release notes nobody asked for. */
export function SoftwareBugs() {
  return (
    <Section id="bugs" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>release notes</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Software Bugs
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
            <Terminal className="h-3.5 w-3.5 text-white/45" />
            <span className="font-mono text-[11px] text-white/45">
              anushka@localhost
            </span>
            <span className="font-mono text-[11px] text-white/25">
              v5.0 · stable-ish
            </span>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {/* CURRENT KNOWN BUGS */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
          className="glass p-7"
        >
          <div className="flex items-center gap-2.5">
            <Bug className="h-4 w-4 text-rose-300" />
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-rose-200/70">
              Current Known Bugs
            </h3>
          </div>

          <ul className="mt-6 space-y-4">
            {BUGS.map((b, i) => (
              <motion.li
                key={b.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                className="flex gap-3"
              >
                <span className="mt-0.5 shrink-0 text-rose-400">❌</span>
                <div>
                  <p className="text-[15px] text-white/85">{b.name}</p>
                  <p className="text-[13px] text-white/35">{b.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-[11px] text-white/25">
            severity: cosmetic · fix planned: absolutely not
          </p>
        </motion.div>

        {/* KNOWN FEATURES */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
          className="glass p-7"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-emerald-300" />
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-200/70">
              Known Features
            </h3>
          </div>

          <ul className="mt-6 space-y-4">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                className="flex gap-3"
              >
                <span className="mt-0.5 shrink-0 text-emerald-400">✔</span>
                <div>
                  <p className="text-[15px] text-white/85">{f.name}</p>
                  <p className="text-[13px] text-white/35">{f.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-[11px] text-white/25">
            do not patch · do not refactor · ship as-is
          </p>
        </motion.div>
      </div>

      <Reveal delay={0.4}>
        <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-white/25">
          closing 4 bugs as wontfix · working as designed
        </p>
      </Reveal>
    </Section>
  );
}
