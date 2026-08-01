"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Ambient backdrop: three slow-drifting gradient blooms + a canvas particle
 * field that parallaxes gently against the pointer. Fixed, pointer-events-none,
 * sits behind everything.
 */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Particle = {
      x: number;
      y: number;
      z: number; // depth 0..1 — drives size, alpha and parallax strength
      vx: number;
      vy: number;
      hue: number;
    };
    let particles: Particle[] = [];

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    function seed() {
      // Density scales with viewport area, capped for mobile battery sanity.
      const count = Math.min(90, Math.round((width * height) / 26000));
      particles = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          vx: (Math.random() - 0.5) * 0.12 * (0.4 + z),
          vy: -(0.05 + Math.random() * 0.22) * (0.4 + z),
          hue: [265, 190, 320, 45][Math.floor(Math.random() * 4)],
        };
      });
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function onPointerMove(e: PointerEvent) {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    function frame() {
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // wrap around the viewport
        if (p.y < -20) p.y = height + 20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const px = p.x + pointer.x * 26 * p.z;
        const py = p.y + pointer.y * 26 * p.z;
        const r = 0.5 + p.z * 1.9;
        const alpha = 0.1 + p.z * 0.45;

        ctx!.beginPath();
        ctx!.fillStyle = `hsla(${p.hue}, 90%, 78%, ${alpha})`;
        ctx!.shadowBlur = 10 * p.z;
        ctx!.shadowColor = `hsla(${p.hue}, 90%, 70%, ${alpha})`;
        ctx!.arc(px, py, r, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* drifting gradient blooms */}
      <motion.div
        aria-hidden
        className="absolute -left-[20%] top-[-15%] h-[70vmax] w-[70vmax] rounded-full opacity-[0.5] blur-[120px] animate-drift"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(139,92,246,0.55), transparent 62%)",
        }}
      />
      <motion.div
        aria-hidden
        className="absolute right-[-18%] top-[25%] h-[62vmax] w-[62vmax] rounded-full opacity-[0.42] blur-[130px] animate-drift"
        style={{
          animationDelay: "-6s",
          background:
            "radial-gradient(circle at 60% 40%, rgba(34,211,238,0.5), transparent 62%)",
        }}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-[-25%] left-[15%] h-[58vmax] w-[58vmax] rounded-full opacity-[0.35] blur-[140px] animate-drift"
        style={{
          animationDelay: "-12s",
          background:
            "radial-gradient(circle at 50% 50%, rgba(251,113,133,0.45), transparent 62%)",
        }}
      />

      {/* particle field */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* vignette + grain */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, transparent 30%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <div className="noise" />
    </div>
  );
}
