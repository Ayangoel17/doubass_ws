"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Pause } from "lucide-react";
import { asset } from "@/lib/asset";

/**
 * Optional background music. OFF by default, always.
 *
 * Plays `/media/music.mp3` if you drop one in. If that file is missing, it
 * falls back to a very quiet generated ambient pad (Web Audio) so the toggle
 * is never a dead button.
 */
export function MusicToggle() {
  const [on, setOn] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gain: GainNode; stop: () => void } | null>(null);

  /** Tiny generated ambient: two detuned sines + slow filter sweep. */
  const startFallback = useCallback(() => {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = ctxRef.current ?? new Ctor();
    ctxRef.current = ctx;
    void ctx.resume();

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 2.5);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.06;
    lfoGain.gain.value = 220;
    lfo.connect(lfoGain).connect(filter.frequency);

    const freqs = [164.81, 220, 246.94, 329.63]; // E3 A3 B3 E4 — soft and open
    const oscs = freqs.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? "triangle" : "sine";
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 6;
      const g = ctx.createGain();
      g.gain.value = 0.25 / freqs.length;
      o.connect(g).connect(filter);
      o.start();
      return o;
    });

    filter.connect(gain).connect(ctx.destination);
    lfo.start();

    nodesRef.current = {
      gain,
      stop: () => {
        const t = ctx.currentTime;
        gain.gain.cancelScheduledValues(t);
        gain.gain.setValueAtTime(gain.gain.value, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
        window.setTimeout(() => {
          oscs.forEach((o) => o.stop());
          lfo.stop();
        }, 900);
      },
    };
  }, []);

  const stopAll = useCallback(() => {
    audioRef.current?.pause();
    nodesRef.current?.stop();
    nodesRef.current = null;
  }, []);

  const toggle = useCallback(async () => {
    if (on) {
      stopAll();
      setOn(false);
      return;
    }
    setOn(true);
    const el = audioRef.current;
    if (el) {
      try {
        el.volume = 0;
        await el.play();
        // gentle 2s fade-in
        const target = 0.32;
        const start = performance.now();
        const fade = (t: number) => {
          const k = Math.min(1, (t - start) / 2000);
          el.volume = target * k;
          if (k < 1) requestAnimationFrame(fade);
        };
        requestAnimationFrame(fade);
        return;
      } catch {
        // file missing or blocked — fall through to generated ambient
      }
    }
    startFallback();
    setHint("no music.mp3 — playing generated ambient");
    window.setTimeout(() => setHint(null), 4000);
  }, [on, startFallback, stopAll]);

  useEffect(() => stopAll, [stopAll]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {hint && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            className="hidden rounded-full border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[10px] text-white/60 backdrop-blur sm:block"
          >
            {hint}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggle}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label={on ? "Pause music" : "Play music"}
        className="glass grid h-12 w-12 place-items-center rounded-full text-white/75 transition-colors hover:text-white"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={on ? "on" : "off"}
            initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
            transition={{ duration: 0.22 }}
          >
            {on ? <Pause className="h-4 w-4" /> : <Music className="h-4 w-4" />}
          </motion.span>
        </AnimatePresence>

        {/* pulsing ring while playing */}
        {on && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full border border-white/30"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </motion.button>

      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} src={asset("/media/music.mp3")} loop preload="none" />
    </div>
  );
}
