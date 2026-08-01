"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Polaroid } from "@/components/Polaroid";
import { MediaFrame } from "@/components/MediaFrame";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { MEMORIES } from "@/data/memories";

/** Page 4 — scattered polaroid wall with a lightbox. */
export function MemoryWall() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => (i + dir + MEMORIES.length) % MEMORIES.length),
    []
  );

  // Arrow-key navigation inside the lightbox
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const active = MEMORIES[index];

  return (
    <Section id="memory-wall" full={false} className="py-28">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>the archive</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Memory Wall
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 max-w-md text-sm text-white/40">
            Evidence collected between 2018 and whenever we stopped being fun.
            Tap anything.
          </p>
        </Reveal>
      </div>

      {/* staggered masonry-ish scatter */}
      <div className="mt-16 columns-2 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
        {MEMORIES.map((m, i) => (
          <div
            key={m.id}
            className="mb-4 break-inside-avoid lg:mb-6"
            style={{ paddingTop: i % 3 === 1 ? "1.5rem" : undefined }}
          >
            <Polaroid
              memory={m}
              index={i}
              onClick={() => {
                setIndex(i);
                setOpen(true);
              }}
            />
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="overflow-hidden rounded-2xl bg-black">
                <MediaFrame memory={active} mode="full" />
              </div>
              <div className="mt-4 px-1 pb-1">
                <DialogTitle className="text-base font-semibold text-white sm:text-lg">
                  {active.caption}
                </DialogTitle>
                {active.subcaption && (
                  <DialogDescription className="mt-1 text-sm text-white/45">
                    {active.subcaption}
                  </DialogDescription>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* nav */}
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <button
              onClick={() => go(-1)}
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-white/55 transition hover:bg-white/10 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <span className="font-mono text-[11px] tracking-widest text-white/30">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(MEMORIES.length).padStart(2, "0")}
            </span>
            <button
              onClick={() => go(1)}
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-white/55 transition hover:bg-white/10 hover:text-white"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
