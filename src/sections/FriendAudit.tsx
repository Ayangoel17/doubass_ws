"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Eye } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";

/** Page 7 — the friend audit. Two panels, one very slightly suspicious. */
export function FriendAudit() {
  return (
    <Section id="friend-audit">
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center text-center">
          <Eyebrow>quarterly review</Eyebrow>
          <Reveal>
            <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
              Friend Audit
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-sm text-white/40">
              Quarterly review. Findings below.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid w-full gap-5 md:grid-cols-2">
          {/* OLD FRIENDS */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="glass overflow-hidden p-7"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                Old Friends
              </h3>
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-white/30">
              status
            </p>

            <div className="mt-6 space-y-3">
              {["Still annoying.", "Still accepted."].map((line, i) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.15, duration: 0.5 }}
                  className="flex items-center gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.06] px-4 py-3"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]" />
                  <span className="text-[15px] text-white/85">{line}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 font-mono text-[11px] text-white/25">
              tenure: unreasonably long · renewal: automatic
              <br />
              knows too much · cannot be fired
            </p>
          </motion.div>

          {/* NEW FRIENDS */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="glass overflow-hidden p-7"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                New Friends
              </h3>
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                <Eye className="h-5 w-5 text-amber-300" />
              </motion.span>
            </div>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-white/30">
              status
            </p>

            <div className="mt-6 space-y-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="flex items-center gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.06] px-4 py-3"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]" />
                <span className="text-[15px] text-white/85">Allowed.</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="flex items-center gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3"
              >
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-amber-300"
                  animate={{ opacity: [1, 0.25, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                <span className="text-[15px] text-white/85">
                  Replacing me?
                </span>
              </motion.div>

              <Reveal delay={0.6}>
                <div className="flex items-center gap-3 rounded-2xl border border-rose-400/25 bg-rose-500/[0.08] px-4 py-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  <span className="text-[15px] font-medium text-rose-100">
                    Application rejected.
                  </span>
                </div>
              </Reveal>
            </div>

            <p className="mt-6 font-mono text-[11px] text-white/25">
              appeals process: does not exist
              <br />
              they seem nice · bring them along · they should meet the group chat
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
