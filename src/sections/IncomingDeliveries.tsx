"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Package, Truck, MapPin, CalendarClock } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Gift {
  id: string;
  emoji: string;
  title: string;
  /** Headline on the back of the card. */
  reveal: string;
  /** The note under the reveal. Each line renders as its own paragraph. */
  note: string[];
  /** Optional small print, rendered in mono at the bottom of the back face. */
  fine?: string;
  /** Optional shipping status badge shown on the front face. */
  status?: string;
  /** Accent gradient for the front face bloom. */
  accent: string;
}

const GIFTS: Gift[] = [
  {
    id: "anxiety-kit",
    emoji: "🫁",
    title: "Emergency Anxiety Kit",
    reveal: "A breathing plushie.",
    status: "🚚 Currently travelling",
    note: [
      "This tiny idiot couldn't make it in time.",
      "It'll be waiting for you before I head back.",
      "Hopefully it'll be useful on the days when your brain decides to become unnecessarily loud.",
    ],
    fine: "(if it helps even a little, it has already done its job)",
    accent: "from-cyan-400/25 to-violet-500/15",
  },
  {
    id: "mystery-brick",
    emoji: "🧱",
    title: "Mystery Brick",
    reveal: "Tiny LEGO set.",
    note: [
      "It comes with instructions. You will not read them.",
      "Estimated build time: 40 minutes. Your actual time: ongoing, indefinite.",
      "One piece will go missing within a week. It will be a structural one.",
    ],
    fine: "assembly unsupervised · complaints not entertained",
    accent: "from-amber-300/25 to-rose-500/15",
  },
  {
    id: "hot-chocolate-pass",
    emoji: "☕",
    title: "Unlimited Hot Chocolate Pass",
    reveal: "Lifetime Access Granted.",
    note: [
      "Terms & Conditions",
      "Valid until... I block you again.",
      "(Which usually lasts approximately 17 minutes.)",
    ],
    fine: "unlimited refills · complaining included free of cost",
    accent: "from-orange-400/25 to-amber-600/15",
  },
  {
    id: "bangalore-package",
    emoji: "🎁",
    title: "Package From Bangalore",
    reveal: "A tiny gift from Bangalore.",
    note: [
      "Because apparently I travel enough to collect random things.",
      "Hopefully you'll like this one more than my gift choosing skills.",
    ],
    accent: "from-fuchsia-400/25 to-cyan-400/15",
  },
];

/** A single glass flip card. Flips on hover, and on tap for touch devices. */
function FlipCard({
  gift,
  index,
  onOpen,
}: {
  gift: Gift;
  index: number;
  onOpen: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;

  // Report the first reveal upward so the tracker knows when all four are seen
  useEffect(() => {
    if (open) onOpen(gift.id);
  }, [open, onOpen, gift.id]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 34, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.08 + Math.floor(index / 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="perspective h-[21rem] sm:h-[22rem]"
    >
      <motion.button
        type="button"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => setPinned((p) => !p)}
        aria-label={`${gift.title} — flip card`}
        animate={{ rotateY: open ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full rounded-3xl text-left outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
      >
        {/* ── front ─────────────────────────────────────────────── */}
        <div
          className="glass absolute inset-0 flex flex-col items-center justify-center gap-5 overflow-hidden p-7"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <div
            className={`pointer-events-none absolute -inset-16 bg-gradient-to-br ${gift.accent} blur-3xl`}
          />
          <motion.span
            className="relative text-6xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]"
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.4,
            }}
          >
            {gift.emoji}
          </motion.span>

          <h3 className="relative text-center text-lg font-semibold tracking-tight text-white">
            {gift.title}
          </h3>

          {gift.status ? (
            <span className="relative inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-300/[0.08] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-amber-200/85">
              {gift.status}
            </span>
          ) : (
            <span className="relative font-mono text-[9px] uppercase tracking-[0.24em] text-white/30">
              tap to open
            </span>
          )}

          {/* shipping label corner */}
          <span className="absolute right-4 top-4 rounded-md border border-white/10 bg-black/30 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35 backdrop-blur">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* ── back ──────────────────────────────────────────────── */}
        <div
          className="glass-strong absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden p-7"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="text-2xl">{gift.emoji}</span>

          <p className="text-lg font-semibold leading-snug tracking-tight text-white">
            {gift.reveal}
          </p>

          <div className="space-y-2">
            {gift.note.map((line) => (
              <p
                key={line}
                className="text-[13px] leading-relaxed text-white/55"
              >
                {line}
              </p>
            ))}
          </div>

          {gift.fine && (
            <p className="mt-1 font-mono text-[10px] leading-relaxed text-white/25">
              {gift.fine}
            </p>
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}

/** Incoming Deliveries — a shipment tracker for gifts that may never arrive. */
export function IncomingDeliveries() {
  const [opened, setOpened] = useState<string[]>([]);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [disclaimerShown, setDisclaimerShown] = useState(false);

  const allOpen = opened.length === GIFTS.length;

  // Once every card has been flipped, let the tracker land, then disclaim
  useEffect(() => {
    if (!allOpen || disclaimerShown) return;
    const t = window.setTimeout(() => {
      setShowDisclaimer(true);
      setDisclaimerShown(true);
    }, 4200);
    return () => window.clearTimeout(t);
  }, [allOpen, disclaimerShown]);

  const markOpen = useCallback((id: string) => {
    setOpened((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  return (
    <Section id="deliveries" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>incoming deliveries 📦</Eyebrow>

        <Reveal>
          <h2 className="headline max-w-2xl text-[clamp(1.8rem,5.2vw,3.2rem)] leading-[1.08]">
            Some gifts are on the way...
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-4 max-w-md text-balance text-sm leading-relaxed text-white/40">
            (Delivery timing depends on Amazon, Bangalore traffic, my laziness
            and fate.)
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-white/35">
              Questionable gift choices?{" "}
              <span className="text-white/70">Absolutely.</span>
            </span>
            <span className="text-white/35">
              Regret? <span className="text-emerald-300/80">Zero.</span>
            </span>
          </div>
        </Reveal>
      </div>

      {/* the four parcels */}
      <div className="mt-14 grid gap-5 sm:grid-cols-2">
        {GIFTS.map((g, i) => (
          <FlipCard
            key={g.id}
            gift={g}
            index={i}
            onOpen={markOpen}
          />
        ))}
      </div>

      {/* ── gift terms & conditions ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass mt-6 overflow-hidden p-0"
      >
        <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.03] px-6 py-3.5">
          <span className="text-sm">🧾</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
            gift terms &amp; conditions
          </span>
        </div>

        <div className="px-6 py-6 sm:px-8">
          <p className="text-[15px] text-white/70">
            The following gifts are provided free of cost.
          </p>
          <p className="mt-1 text-[15px] font-medium text-white">
            Except...
          </p>

          {/* the one gift with a price attached */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="mt-5 flex flex-col gap-4 rounded-2xl border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/[0.1] to-cyan-400/[0.06] px-5 py-5 sm:flex-row sm:items-center"
          >
            <motion.span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-black/25 text-2xl"
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 1.5 }}
            >
              🎮
            </motion.span>

            <div className="min-w-0">
              <p className="text-lg font-semibold tracking-tight text-white">
                Arcade Challenge
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-white/60">
                The loser buys the winner a surprise gift.
              </p>
            </div>

            <div className="sm:ml-auto sm:text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-200/60">
                spoiler
              </p>
              <p className="mt-1 text-[15px] font-medium text-white">
                You&apos;re going to lose. 😂
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-white/30">
                start saving money
              </p>
            </div>
          </motion.div>

          <p className="mt-5 font-mono text-[11px] leading-relaxed text-white/25">
            terms subject to change · challenge non-negotiable · rematches
            granted generously
          </p>
        </div>
      </motion.div>

      {/* progress hint until everything has been opened */}
      <AnimatePresence>
        {!allOpen && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-white/25"
          >
            {opened.length}/{GIFTS.length} parcels opened · tracker unlocks after
            all four
          </motion.p>
        )}
      </AnimatePresence>

      {/* ── shipment tracker ──────────────────────────────────────── */}
      <AnimatePresence>
        {allOpen && (
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong mt-10 overflow-hidden p-0"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-6 py-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                shipment status
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/70">
                live
              </span>
            </div>

            <div className="px-6 py-8 sm:px-9">
              {/* timeline */}
              <ol className="relative space-y-7">
                {/* the rail */}
                <span
                  aria-hidden
                  className="absolute left-[15px] top-2 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-emerald-400/60 via-amber-300/50 to-white/10"
                />

                {[
                  {
                    icon: Package,
                    label: "Packed",
                    emoji: "📦",
                    tone: "done" as const,
                    detail: "Bubble wrap used generously. Possibly excessively.",
                  },
                  {
                    icon: Truck,
                    label: "In Transit",
                    emoji: "🚚",
                    tone: "active" as const,
                    detail: "Moving. Direction unconfirmed.",
                  },
                  {
                    icon: MapPin,
                    label: "Somewhere between",
                    emoji: "📍",
                    tone: "pending" as const,
                    detail: "Bangalore, Amazon, Destiny and my procrastination.",
                  },
                ].map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.li
                      key={step.label}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.18, duration: 0.55 }}
                      className="relative flex gap-4 pl-0"
                    >
                      <span
                        className={
                          step.tone === "done"
                            ? "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                            : step.tone === "active"
                              ? "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-amber-300/40 bg-amber-300/15 text-amber-300"
                              : "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/45"
                        }
                      >
                        {step.tone === "active" && (
                          <motion.span
                            className="absolute inset-0 rounded-full border border-amber-300/50"
                            animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity }}
                          />
                        )}
                        <Icon className="h-3.5 w-3.5" />
                      </span>

                      <div className="min-w-0 pt-0.5">
                        <p className="flex items-center gap-2 text-[15px] font-medium text-white">
                          <span>{step.emoji}</span>
                          {step.label}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-white/40">
                          {step.detail}
                        </p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>

              <div className="hairline my-8" />

              {/* ETA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.6 }}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5"
              >
                <motion.span
                  animate={{ rotate: [0, 12, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, repeatDelay: 1 }}
                >
                  <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
                </motion.span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                    estimated delivery
                  </p>
                  <p className="mt-1.5 text-balance text-[17px] font-medium leading-relaxed text-white">
                    Whenever we finally stop acting like responsible adults and
                    meet.
                  </p>
                </div>
              </motion.div>

              <p className="mt-6 text-center font-mono text-[11px] text-white/25">
                tracking id: FRND-📦-2026 · carrier: unreliable · updates: none
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── disclaimer ────────────────────────────────────────────── */}
      <Dialog open={showDisclaimer} onOpenChange={setShowDisclaimer}>
        <DialogContent className="w-[min(92vw,26rem)] text-center">
          <motion.div
            initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 230, damping: 14 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/15 bg-white/10 text-3xl"
          >
            📦
          </motion.div>

          <DialogTitle className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
            Disclaimer
          </DialogTitle>

          <div className="mt-4 space-y-2">
            <p className="text-lg font-medium text-white">
              Questionable gift choices.
            </p>
            <p className="text-lg font-medium text-emerald-200/90">
              Certified friendship.
            </p>
            <p className="text-lg font-medium text-rose-200/90">No refunds.</p>
          </div>

          <DialogDescription className="mt-5 font-mono text-[11px] leading-relaxed text-white/25">
            exchanges accepted only in person · receipt lost immediately
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
