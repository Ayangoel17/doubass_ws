"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Meter } from "@/components/Meter";

/** Roast Meter — objective measurements, obviously. */
export function RoastMeter() {
  return (
    <Section id="roast">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>telemetry</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Roast Meter
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 text-sm text-white/40">
            Live metrics. Independently verified by everyone who knows you.
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-12% 0px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong mt-12 w-full max-w-xl p-7 text-left sm:p-9"
        >
          <div className="flex items-center gap-2.5">
            <motion.span
              animate={{ scale: [1, 1.15, 1], rotate: [0, -6, 6, 0] }}
              transition={{ duration: 2.6, repeat: Infinity }}
            >
              <Flame className="h-4 w-4 text-orange-400" />
            </motion.span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/35">
              performance dashboard
            </span>
          </div>

          <div className="mt-8 space-y-7">
            <Meter
              label="Bullying Skills"
              value="100%"
              pct={100}
              tone="bad"
              delay={0.1}
            />
            <Meter
              label="Reply Speed"
              value="22%"
              pct={22}
              tone="warn"
              delay={0.25}
            />
            <Meter
              label="Drama"
              value="Infinite"
              marquee
              tone="wild"
              delay={0.4}
            />
            <Meter
              label="Adulting"
              value="Loading..."
              marquee
              tone="good"
              delay={0.55}
            />
          </div>

          <div className="hairline my-7" />

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
            additional telemetry
          </p>

          <div className="mt-6 space-y-7">
            <Meter
              label="2 AM reel deployment"
              value="Operational"
              pct={100}
              tone="bad"
              delay={0.1}
            />
            <Meter
              label="Brownie production"
              value="0%"
              pct={0}
              tone="warn"
              delay={0.2}
            />
            <Meter
              label='"Haan dekhte hain" usage'
              value="Peak"
              pct={97}
              tone="wild"
              delay={0.3}
            />
            <Meter
              label="Gluten resistance"
              value="0%"
              pct={0}
              tone="bad"
              delay={0.4}
            />
          </div>

          <div className="hairline my-7" />

          <p className="font-mono text-[11px] leading-relaxed text-white/25">
            last updated: just now · next review: never
            <br />
            note: no metric here is a problem to be fixed
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
