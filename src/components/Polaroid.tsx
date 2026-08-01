"use client";

import { motion } from "framer-motion";
import type { Memory } from "@/data/memories";
import { MediaFrame } from "@/components/MediaFrame";
import { cn } from "@/lib/utils";

interface PolaroidProps {
  memory: Memory;
  onClick?: () => void;
  className?: string;
  index?: number;
}

/**
 * A scattered polaroid: tilted, tape-lit, lifts and straightens on hover.
 */
export function Polaroid({ memory, onClick, className, index = 0 }: PolaroidProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 40, rotate: memory.tilt * 1.8, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotate: memory.tilt, scale: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.75,
        delay: (index % 4) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        rotate: 0,
        y: -10,
        scale: 1.035,
        transition: { type: "spring", stiffness: 300, damping: 22 },
      }}
      whileTap={{ scale: 0.985 }}
      className={cn(
        "group relative block w-full rounded-[14px] bg-gradient-to-b from-[#f7f6f2] to-[#e9e7e0] p-2.5 pb-11 text-left shadow-[0_24px_50px_-24px_rgba(0,0,0,0.95)] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-white/60",
        className
      )}
    >
      <div className="relative overflow-hidden rounded-[6px] bg-black">
        <MediaFrame memory={memory} />
        {/* glare sweep */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
        {memory.kind === "gif" && (
          <span className="absolute left-2 top-2 rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-white/80 backdrop-blur">
            GIF
          </span>
        )}
      </div>
      <p className="absolute inset-x-3 bottom-3 truncate text-center font-medium text-[13px] text-ink-900/80">
        {memory.caption}
      </p>
    </motion.button>
  );
}
