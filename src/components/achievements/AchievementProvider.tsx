"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy } from "lucide-react";

/**
 * Tiny achievement system. Hidden achievements unlock from interactions
 * scattered across the site and surface as a PS5-style toast.
 */

export type AchievementId =
  | "certified-nerd"
  | "brownie-debt-collector"
  | "frequent-flyer"
  | "delhi-disaster-dlc"
  | "emergency-responder"
  | "persistent-deleter";

export interface Achievement {
  id: AchievementId;
  title: string;
  description: string;
  icon: string;
  /** Hidden ones aren't listed anywhere until unlocked. */
  hidden: boolean;
}

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  "certified-nerd": {
    id: "certified-nerd",
    title: "Certified Nerd",
    description: "Entered the Konami code. Of course you did.",
    icon: "👹",
    hidden: true,
  },
  "brownie-debt-collector": {
    id: "brownie-debt-collector",
    title: "Brownie Debt Collector",
    description: "Acknowledged the outstanding brownie. Legally binding.",
    icon: "🍫",
    hidden: true,
  },
  "frequent-flyer": {
    id: "frequent-flyer",
    title: "Frequent Flyer",
    description: "Found the benefits portal. Still no discount.",
    icon: "✈️",
    hidden: true,
  },
  "delhi-disaster-dlc": {
    id: "delhi-disaster-dlc",
    title: "Delhi Disaster DLC",
    description: "Ran the chaos simulation. Results were predictable.",
    icon: "🌧️",
    hidden: true,
  },
  "emergency-responder": {
    id: "emergency-responder",
    title: "Emergency Responder",
    description: "Pressed the panic button ten times. Feeling better?",
    icon: "🚨",
    hidden: true,
  },
  "persistent-deleter": {
    id: "persistent-deleter",
    title: "Certified Quitter",
    description: "Tried to delete the personality. Failed. Obviously.",
    icon: "🛡️",
    hidden: true,
  },
};

interface AchievementContextValue {
  unlocked: AchievementId[];
  unlock: (id: AchievementId) => void;
  isUnlocked: (id: AchievementId) => boolean;
}

const AchievementContext = createContext<AchievementContextValue | null>(null);

export function useAchievements() {
  const ctx = useContext(AchievementContext);
  if (!ctx)
    throw new Error("useAchievements must be used inside AchievementProvider");
  return ctx;
}

export function AchievementProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<AchievementId[]>([]);
  const [queue, setQueue] = useState<AchievementId[]>([]);

  const unlock = useCallback((id: AchievementId) => {
    setUnlocked((prev) => {
      if (prev.includes(id)) return prev;
      setQueue((q) => [...q, id]);
      window.setTimeout(
        () => setQueue((q) => q.filter((qid) => qid !== id)),
        4600
      );
      // Nerd bonus: it also logs. Check the console.
      // eslint-disable-next-line no-console
      console.log(
        `%c 🏆 ACHIEVEMENT UNLOCKED %c ${ACHIEVEMENTS[id].title} `,
        "background:#fbbf24;color:#0a0b11;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px",
        "background:#12141c;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px"
      );
      return [...prev, id];
    });
  }, []);

  const value = useMemo(
    () => ({
      unlocked,
      unlock,
      isUnlocked: (id: AchievementId) => unlocked.includes(id),
    }),
    [unlocked, unlock]
  );

  return (
    <AchievementContext.Provider value={value}>
      {children}

      {/* toast stack */}
      <div className="pointer-events-none fixed left-1/2 top-5 z-[70] flex w-[min(92vw,24rem)] -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-6 sm:translate-x-0">
        <AnimatePresence>
          {queue.map((id) => {
            const a = ACHIEVEMENTS[id];
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: -24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="glass-strong relative flex items-center gap-3.5 overflow-hidden rounded-2xl px-4 py-3.5"
              >
                <motion.span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent"
                  initial={{ x: "-120%" }}
                  animate={{ x: "120%" }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                />
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-amber-300/25 bg-amber-300/10 text-xl">
                  {a.icon}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-amber-200/70">
                    <Trophy className="h-3 w-3" /> achievement unlocked
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">
                    {a.title}
                  </p>
                  <p className="truncate text-[12px] text-white/45">
                    {a.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </AchievementContext.Provider>
  );
}
