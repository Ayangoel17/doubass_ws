"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Memory } from "@/data/memories";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/asset";

/** Deterministic gradient per id so placeholders look intentional, not broken. */
function gradientFor(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 360;
  const a = hash;
  const b = (hash + 70) % 360;
  return `linear-gradient(135deg, hsl(${a} 70% 22%), hsl(${b} 65% 12%))`;
}

interface MediaFrameProps {
  memory: Memory;
  /** Lightbox mode plays videos with controls; grid mode shows a poster. */
  mode?: "grid" | "full";
  className?: string;
}

/**
 * Renders a photo / gif / video, and degrades gracefully to a designed
 * placeholder when the file hasn't been added to /public/media yet.
 */
export function MediaFrame({ memory, mode = "grid", className }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const isVideo = memory.kind === "video";
  const showPlaceholder = failed || (isVideo && mode === "grid" && (posterFailed || !memory.poster));

  if (showPlaceholder) {
    return (
      <div
        className={cn(
          "relative grid aspect-[4/5] w-full place-items-center overflow-hidden",
          className
        )}
        style={{ background: gradientFor(memory.id) }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.14),transparent_60%)]" />
        <div className="relative flex flex-col items-center gap-2 px-4 text-center">
          <span className="text-4xl drop-shadow-[0_4px_18px_rgba(0,0,0,0.6)]">
            {memory.emoji}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
            {isVideo ? "video slot" : memory.kind === "gif" ? "gif slot" : "photo slot"}
          </span>
          <span className="font-mono text-[10px] text-white/25 break-all">
            {memory.src.replace("/media/", "")}
          </span>
        </div>
        {isVideo && (
          <div className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/45 backdrop-blur">
            <Play className="h-4 w-4 fill-white text-white" />
          </div>
        )}
      </div>
    );
  }

  if (isVideo && mode === "full") {
    return (
      <video
        className={cn("w-full rounded-2xl bg-black object-contain", className)}
        src={asset(memory.src)}
        poster={asset(memory.poster ?? "")}
        autoPlay
        muted
        loop
        playsInline
        controls
        onError={() => setFailed(true)}
      />
    );
  }

  if (isVideo) {
    return (
      <div className={cn("relative aspect-[4/5] w-full overflow-hidden", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(memory.poster ?? "")}
          alt={memory.caption}
          className="h-full w-full object-cover"
          onError={() => setPosterFailed(true)}
        />
        <div className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 backdrop-blur">
          <Play className="h-4 w-4 fill-white text-white" />
        </div>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={asset(memory.src)}
      alt={memory.caption}
      loading="lazy"
      className={cn(
        mode === "full"
          ? "max-h-[62vh] w-full rounded-2xl object-contain"
          : "aspect-[4/5] w-full object-cover",
        className
      )}
      onError={() => setFailed(true)}
    />
  );
}
