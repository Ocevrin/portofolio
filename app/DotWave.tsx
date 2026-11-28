"use client";

import { useEffect, useRef } from "react";

const GAP = 9; // jarak antar titik (px)
const FRAME_MS = 33; // ~30 fps, cukup halus dan hemat baterai

// Latar gelombang titik. Warnanya mengikuti `color` milik canvas.
export default function DotWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = getComputedStyle(canvas).color;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (let x = GAP / 2; x < width; x += GAP) {
        const crest = height * (0.78 + 0.09 * Math.sin(x * 0.006 + t * 0.7) + 0.05 * Math.sin(x * 0.017 - t * 1.1));
        const glow = 0.65 + 0.35 * Math.sin(x * 0.011 - t * 0.9);
        for (let y = GAP / 2; y < height; y += GAP) {
          const depth = Math.min(1, Math.max(0, (y - crest + 90) / 180));
          const ripple = 0.75 + 0.25 * Math.sin(x * 0.03 + y * 0.045 - t * 2);
          const strength = depth * glow * ripple;
          const size = 1.2 + 2.6 * strength;
          // Di layar sempit gelombang menimpa teks, jadi dibuat lebih redup
          ctx.globalAlpha = (0.07 + 0.55 * strength) * (width < 768 ? 0.5 : 0.85);
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now / 1000);
    };

    const resizer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(last / 1000);
    });
    resizer.observe(canvas);

    // Animasi hanya jalan saat terlihat di layar
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    watcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-volt" />;
}
