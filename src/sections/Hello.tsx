"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { scrollToId } from "@/lib/utils";

/** Word-by-word entrance for the headline. */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const word = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Page 1 — the greeting. */
export function Hello() {
  return (
    <Section id="hello" parallax={30}>
      <div className="flex flex-col items-center text-center">
        <Eyebrow>archive unlocked</Eyebrow>

        <Reveal>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.34em] text-white/35">
            The Original Anushka
          </p>
        </Reveal>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="headline text-[clamp(2.6rem,10vw,6.5rem)] leading-[0.95]"
        >
          {["Hi", "Dumbass"].map((w) => (
            <motion.span key={w} variants={word} className="mr-4 inline-block">
              <span className="text-gradient">{w}</span>
            </motion.span>
          ))}
          <motion.span
            variants={word}
            className="inline-block"
            animate={{ rotate: [0, 16, -8, 14, 0] }}
            transition={{
              duration: 1.6,
              delay: 1.1,
              repeat: Infinity,
              repeatDelay: 3.5,
            }}
            style={{ transformOrigin: "70% 70%" }}
          >
            👋
          </motion.span>
        </motion.h1>

        <Reveal delay={0.45} className="mt-6">
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-white/40">
            Factory Restore Required.
          </p>
        </Reveal>

        <Reveal delay={0.58} className="mt-9 max-w-xl">
          <p className="text-lg font-medium text-white/85 sm:text-xl">
            Happy Friendship Day.
          </p>
        </Reveal>

        <Reveal delay={0.7} className="mt-5 max-w-xl">
          <p className="text-balance text-[15px] leading-relaxed text-white/55 sm:text-base">
            Life has been weird lately.
          </p>
        </Reveal>

        <Reveal delay={0.8} className="mt-2 max-w-xl">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[15px] leading-relaxed text-white/55 sm:text-base">
            <span>Jobs changed.</span>
            <span>People changed.</span>
            <span>Relationships changed.</span>
          </p>
        </Reveal>

        <Reveal delay={0.92} className="mt-6 max-w-xl">
          <p className="text-balance text-[15px] leading-relaxed text-white/55 sm:text-base">
            So before adulthood permanently corrupts your software...
          </p>
        </Reveal>

        <Reveal delay={1.02} className="mt-3 max-w-xl">
          <p className="text-balance text-[15px] leading-relaxed text-white/80 sm:text-base">
            I wanted to restore the version of you I remember.
          </p>
        </Reveal>

        <Reveal delay={1.18} className="mt-12">
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToId("restore")}
          >
            Continue
            <ArrowDown className="h-4 w-4" />
          </Button>
        </Reveal>

        {/* scroll cue */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/25"
          animate={{ y: [0, 7, 0], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>
    </Section>
  );
}
