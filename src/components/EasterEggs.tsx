"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  useAchievements,
  type AchievementId,
} from "@/components/achievements/AchievementProvider";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Typed secret words. No prompt, no input box — just start typing anywhere. */
const SECRET_WORDS = ["brownie", "flight"] as const;
type SecretWord = (typeof SECRET_WORDS)[number];

const SNIPPET = `if (anushka.isSad) {
    remindHerWhoSheIs();
}

return Friendship;`;

/**
 * Hidden layer: Konami code -> debug mode, typed words -> hidden pages,
 * plus a console greeting. Nothing here is required to enjoy the site,
 * which is exactly why it's here.
 */
export function EasterEggs() {
  const { unlocked, unlock } = useAchievements();
  const [debug, setDebug] = useState(false);
  const [secret, setSecret] = useState<SecretWord | null>(null);
  const konamiBuffer = useRef<string[]>([]);
  const typedBuffer = useRef("");

  // Console greeting — for the one person who will definitely open devtools
  useEffect(() => {
    /* eslint-disable no-console */
    console.log(
      "%cTHE ORIGINAL ANUSHKA",
      "font-size:22px;font-weight:800;letter-spacing:-0.02em;background:linear-gradient(90deg,#a78bfa,#22d3ee);-webkit-background-clip:text;color:transparent"
    );
    console.log(
      "%cFactory Restore Required.",
      "color:#94a3b8;font-style:italic"
    );
    console.log(`%c${SNIPPET}`, "color:#7dd3fc;font-family:monospace");
    console.log(
      "%cpsst — konami code. ↑ ↑ ↓ ↓ ← → ← → B A",
      "color:#fbbf24;font-family:monospace"
    );
    console.log(
      "%calso try typing: brownie · flight",
      "color:#fbbf24;font-family:monospace"
    );
    /* eslint-enable no-console */
  }, []);

  const openDebug = useCallback(() => {
    unlock("certified-nerd");
    setDebug(true);
  }, [unlock]);

  const openSecret = useCallback(
    (word: SecretWord) => {
      unlock(word === "brownie" ? "brownie-debt-collector" : "frequent-flyer");
      setSecret(word);
    },
    [unlock]
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      // Never hijack typing inside a real field
      const el = e.target as HTMLElement | null;
      if (el && /^(INPUT|TEXTAREA)$/.test(el.tagName)) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      // konami
      konamiBuffer.current = [...konamiBuffer.current, key].slice(
        -KONAMI.length
      );
      if (KONAMI.every((k, i) => konamiBuffer.current[i] === k)) {
        konamiBuffer.current = [];
        openDebug();
      }

      // typed words
      if (/^[a-z]$/.test(key)) {
        typedBuffer.current = (typedBuffer.current + key).slice(-16);
        const hit = SECRET_WORDS.find((w) => typedBuffer.current.endsWith(w));
        if (hit) {
          typedBuffer.current = "";
          openSecret(hit);
        }
      }

      if (e.key === "Escape") setDebug(false);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openDebug, openSecret]);

  const hiddenIds = Object.keys(ACHIEVEMENTS) as AchievementId[];

  return (
    <>
      {/* ── debug chrome ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {debug && (
          <motion.div
            key="debug-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[60]"
          >
            <div
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />
            <div className="absolute inset-3 rounded-xl border border-cyan-300/25" />
            <p className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300/70">
              debug mode · esc to exit
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {debug && (
          <motion.div
            key="debug-panel"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="glass-strong fixed bottom-5 left-5 z-[65] w-[min(92vw,23rem)] overflow-hidden p-0"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/70">
                <Terminal className="h-3.5 w-3.5" /> console
              </span>
              <button
                onClick={() => setDebug(false)}
                className="grid h-7 w-7 place-items-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <pre className="overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-relaxed text-cyan-100/85">
              <code>{SNIPPET}</code>
            </pre>

            <div className="border-t border-white/10 px-4 py-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
                commands
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-cyan-100/70">
                &gt; type <span className="text-amber-300">brownie</span> ·{" "}
                <span className="text-amber-300">flight</span>
              </p>
            </div>

            <div className="border-t border-white/10 px-4 py-3.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
                hidden achievements · {unlocked.length}/{hiddenIds.length}
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {hiddenIds.map((id) => {
                  const got = unlocked.includes(id);
                  return (
                    <li
                      key={id}
                      className="flex items-center gap-2.5 font-mono text-[11px]"
                    >
                      <span className={got ? "" : "opacity-25 grayscale"}>
                        {ACHIEVEMENTS[id].icon}
                      </span>
                      <span className={got ? "text-white/80" : "text-white/25"}>
                        {got ? ACHIEVEMENTS[id].title : "???????"}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── hidden page: brownie ─────────────────────────────────────── */}
      <Dialog
        open={secret === "brownie"}
        onOpenChange={(v) => !v && setSecret(null)}
      >
        <DialogContent className="w-[min(92vw,29rem)] text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber-200/60">
            secret page unlocked
          </p>

          <motion.div
            initial={{ scale: 0.6, rotate: -14, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 230, damping: 14 }}
            className="mx-auto mt-4 grid h-16 w-16 place-items-center rounded-2xl border border-amber-500/25 bg-amber-600/15 text-3xl"
          >
            🍫
          </motion.div>

          <DialogTitle className="mt-5 text-2xl font-semibold tracking-tight text-white">
            Outstanding Brownie Debt
          </DialogTitle>

          <div className="mt-6 space-y-4 text-left">
            <div className="rounded-2xl border border-rose-400/20 bg-rose-500/[0.07] px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-200/70">
                interest accumulated
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Dangerously High.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.07] px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-200/70">
                only acceptable repayment
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Homemade brownies.
              </p>
            </div>
          </div>

          <DialogDescription className="mt-5 font-mono text-[11px] leading-relaxed text-white/25">
            store-bought detected instantly · gluten-free accepted, obviously
          </DialogDescription>
        </DialogContent>
      </Dialog>

      {/* ── hidden page: flight ──────────────────────────────────────── */}
      <Dialog
        open={secret === "flight"}
        onOpenChange={(v) => !v && setSecret(null)}
      >
        <DialogContent className="w-[min(92vw,29rem)] overflow-hidden p-0">
          <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              employee benefit portal
            </span>
            <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.2em] text-amber-200/60">
              secret page
            </span>
          </div>

          <div className="px-6 py-7">
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4"
            >
              <motion.span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl"
                animate={{ y: [0, -3, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ✈️
              </motion.span>
              <div>
                <DialogTitle className="text-xl font-semibold tracking-tight text-white">
                  Discount Sharing
                </DialogTitle>
                <DialogDescription className="mt-0.5 text-[13px] text-white/40">
                  Module: generosity.exe
                </DialogDescription>
              </div>
            </motion.div>

            <div className="hairline my-6" />

            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  status
                </span>
                <span className="flex items-baseline gap-1 text-[15px] font-medium text-amber-300">
                  Pending
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.15, 1, 0.15] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.22,
                      }}
                    >
                      .
                    </motion.span>
                  ))}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                  reason
                </span>
                <span className="text-[15px] font-medium text-rose-200">
                  Employee selfish.
                </span>
              </div>
            </div>

            <p className="mt-6 font-mono text-[11px] leading-relaxed text-white/25">
              ticket reopened by: your fellow dumbass
              <br />
              expected resolution: after the house party
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
