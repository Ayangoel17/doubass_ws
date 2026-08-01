"use client";

import { motion } from "framer-motion";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { MediaFrame } from "@/components/MediaFrame";
import { PS_PHOTO, type Memory } from "@/data/memories";

/** The P.S. polaroid, wrapped as a Memory so it gets the same fallback. */
const PS_MEMORY: Memory = {
  id: "ps-photo",
  kind: "image",
  src: PS_PHOTO.src,
  caption: "Exhibit B.",
  emoji: PS_PHOTO.emoji,
  tilt: -3,
};

/** Page 11 — P.S. */
export function PostScript() {
  return (
    <Section id="ps">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>p.s.</Eyebrow>

        <motion.div
          initial={{ opacity: 0, y: 60, rotate: -8, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ type: "spring", stiffness: 110, damping: 16 }}
          whileHover={{ rotate: 0, scale: 1.02, y: -8 }}
          className="mt-4 w-full max-w-[21rem] rounded-[16px] bg-gradient-to-b from-[#f8f7f3] to-[#e8e6df] p-3 pb-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,1)] sm:max-w-[24rem]"
        >
          <div className="overflow-hidden rounded-[8px] bg-black">
            <MediaFrame memory={PS_MEMORY} />
          </div>

          <div className="mt-5 space-y-1 px-2">
            <p className="text-lg font-semibold tracking-tight text-ink-900/85">
              See?
            </p>
            <p className="text-lg font-semibold tracking-tight text-ink-900/85">
              I&apos;m not ugly.
            </p>
            <p className="text-lg font-semibold tracking-tight text-ink-900/85">
              Dumbass bitch. 😂
            </p>
          </div>
        </motion.div>

        <Reveal delay={0.4}>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.24em] text-white/25">
            this slide was unnecessary and stays anyway
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
