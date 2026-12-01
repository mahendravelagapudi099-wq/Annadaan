"use client";

import React, { useEffect, useRef, useState } from "react";

// Seeded PRNG (Mulberry32) so rising steam curves share consistent equilibrium across loads
function createRng(seed: number) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface SteamStrand {
  xNorm: number;
  yNorm: number;
  speed: number;
  amp: number;
  freq: number;
  phase: number;
  lengthNorm: number;
  lineWidth: number;
  isSaffron: boolean;
  alpha: number;
}

export function AlgorithmicSteamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const lowPower =
      (typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2) ||
      Boolean(nav.connection?.saveData);

    const evaluate = () => setDisabled(reduced.matches || lowPower);
    evaluate();
    reduced.addEventListener("change", evaluate);
    return () => reduced.removeEventListener("change", evaluate);
  }, []);

  useEffect(() => {
    if (disabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rng = createRng(20260417);
    const strands: SteamStrand[] = Array.from({ length: 24 }, (_, idx) => ({
      xNorm: 0.04 + (idx / 24) * 0.92 + (rng() - 0.5) * 0.04,
      yNorm: rng() * 1.15,
      speed: 0.025 + rng() * 0.032,
      amp: 14 + rng() * 24,
      freq: 1.6 + rng() * 1.8,
      phase: rng() * Math.PI * 2,
      lengthNorm: 0.24 + rng() * 0.22,
      lineWidth: 1.1 + rng() * 1.4,
      isSaffron: idx % 3 === 1,
      alpha: 0.08 + rng() * 0.09,
    }));

    let width = 0;
    let height = 0;
    let isVisible = false;
    let rafId = 0;
    let lastFrameTime = 0;
    const FRAME_MS = 1000 / 30;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const draw = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      if (now - lastFrameTime >= FRAME_MS) {
        const dt = lastFrameTime ? Math.min(0.08, (now - lastFrameTime) / 1000) : 0.033;
        lastFrameTime = now;

        ctx.clearRect(0, 0, width, height);
        const timeSec = now * 0.00055;

        for (const s of strands) {
          s.yNorm -= s.speed * dt;
          if (s.yNorm < -s.lengthNorm - 0.1) {
            s.yNorm = 1.08 + rng() * 0.14;
          }

          const startY = s.yNorm * height;
          const endY = (s.yNorm - s.lengthNorm) * height;
          const baseX = s.xNorm * width;
          const segments = 14;

          ctx.beginPath();
          for (let j = 0; j <= segments; j += 1) {
            const p = j / segments;
            const py = startY + (endY - startY) * p;
            const fieldAngle =
              Math.sin(p * Math.PI * s.freq + timeSec + s.phase) * 0.65 +
              Math.cos(s.xNorm * 6 + py * 0.006 - timeSec * 0.7) * 0.35;
            const px = baseX + fieldAngle * s.amp * (0.4 + p * 0.85);
            if (j === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }

          ctx.lineCap = "round";
          ctx.lineWidth = s.lineWidth;
          ctx.strokeStyle = s.isSaffron
            ? `rgba(245, 158, 11, ${s.alpha})`
            : `rgba(129, 199, 132, ${s.alpha * 1.15})`;
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && isVisible) {
        startLoop();
      }
    };

    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}
