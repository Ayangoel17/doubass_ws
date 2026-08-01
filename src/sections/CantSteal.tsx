"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Section, Reveal, Eyebrow } from "@/components/Section";

const TRAITS = [
  { emoji: "💃", title: "Dancing randomly", note: "No music required. Never was." },
  { emoji: "😂", title: "Laughing too loudly", note: "The library turned around. Twice." },
  {
    emoji: "🍫",
    title: "Hot chocolate addiction",
    note: "A personality trait, not a beverage. Coffee was never invited.",
  },
  { emoji: "👹", title: "Bullying everyone", note: "Certified. Affectionate. Relentless." },
  {
    emoji: "❤️",
    title: "Caring too much",
    note: "Denies it. Does it anyway. Every time.",
  },
  {
    emoji: "🧠",
    title: "Random overthinking",
    note: "3am. A text from 2021. Full forensic analysis.",
  },
  {
    emoji: "🎭",
    title: "Dramatic reactions",
    note: "Spilled water. Season finale energy.",
  },
];

/** Card with pointer-tracking 3D tilt + glow follow. */
function TraitCard({
  trait,
  index,
}: {
  trait: (typeof TRAITS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), {
    stiffness: 200,
    damping: 20,
  });
  const glowX = useTransform(mx, (v) => `${v * 100}%`);
  const glowY = useTransform(my, (v) => `${v * 100}%`);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="perspective"
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ y: -6 }}
        className="glass group relative h-full overflow-hidden p-6 transition-colors hover:border-white/25"
      >
        {/* cursor-following bloom */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: useTransform(
              [glowX, glowY],
              ([x, y]) =>
                `radial-gradient(220px circle at ${x} ${y}, rgba(255,255,255,0.13), transparent 65%)`
            ),
          }}
        />
        <motion.div
          className="text-4xl"
          style={{ transform: "translateZ(40px)" }}
          whileHover={{ scale: 1.22, rotate: -8 }}
          transition={{ type: "spring", stiffness: 320, damping: 14 }}
        >
          {trait.emoji}
        </motion.div>
        <h3
          className="mt-4 text-lg font-semibold tracking-tight text-white"
          style={{ transform: "translateZ(28px)" }}
        >
          {trait.title}
        </h3>
        <p
          className="mt-1.5 text-sm leading-relaxed text-white/45"
          style={{ transform: "translateZ(18px)" }}
        >
          {trait.note}
        </p>
      </motion.div>
    </motion.div>
  );
}

/** Page 3 — the non-negotiables. */
export function CantSteal() {
  return (
    <Section id="cant-steal" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>non-negotiables</Eyebrow>
        <Reveal>
          <h2 className="headline max-w-3xl text-[clamp(1.9rem,5.5vw,3.4rem)] leading-[1.08]">
            {/*
              Spec listed this heading as "Things heartbreak does not get to
              steal" but also said not to reference breakups. Went with
              "adulthood" — same punch, no reminder. One-word swap if you
              disagree.
            */}
            Things adulthood{" "}
            <span className="text-gradient">does not</span> get to steal.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 text-sm text-white/40">
            Non-transferable. Non-refundable. Survived four years of viva.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TRAITS.map((t, i) => (
          <TraitCard key={t.title} trait={t} index={i} />
        ))}
      </div>
    </Section>
  );
}
