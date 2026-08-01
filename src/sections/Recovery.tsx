"use client";

import { motion } from "framer-motion";
import { Section, Eyebrow } from "@/components/Section";

/**
 * Page 9 — System Recovery. The quiet one.
 * Lines rise one at a time; no buttons, no ask, no pressure.
 */
const LINES: { text: string; strong?: boolean; gap?: boolean }[] = [
  { text: "The world changes." },
  { text: "Jobs change." },
  { text: "Relationships change." },
  { text: "People come." },
  { text: "People leave." },
  { text: "But I genuinely hope one thing never changes.", gap: true },
  { text: "The version of you that laughed without thinking.", strong: true },
  { text: "The version that danced without caring.", strong: true },
  { text: "The version that made everyone around her smile.", strong: true },
  { text: "I hope life never takes that version away.", gap: true },
];

export function Recovery() {
  return (
    <Section id="recovery" className="py-36">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>recovery</Eyebrow>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]"
        >
          System Recovery
        </motion.h2>

        <div className="mt-14 flex max-w-xl flex-col items-center gap-3">
          {LINES.map((line, i) => (
            <motion.p
              key={line.text}
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 0.9,
                delay: Math.min(i * 0.12, 1.1),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={[
                line.gap ? "mt-8" : "",
                line.strong
                  ? "text-balance text-xl font-medium leading-relaxed text-white sm:text-2xl"
                  : "text-balance text-base leading-relaxed text-white/50 sm:text-lg",
              ].join(" ")}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        {/* slow breathing glow under the text */}
        <motion.div
          aria-hidden
          className="pointer-events-none mt-16 h-px w-56 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          animate={{ opacity: [0.25, 0.75, 0.25], width: ["12rem", "18rem", "12rem"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </Section>
  );
}
