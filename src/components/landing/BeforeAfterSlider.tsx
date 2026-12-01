"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { getImagesForSection } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import { ResponsivePhoto } from "./ResponsivePhoto";

interface BeforeAfterSliderProps {
  t: TranslationMap;
}

export function BeforeAfterSlider({ t }: BeforeAfterSliderProps) {
  const beforeAsset = useMemo(() => getImagesForSection("compare-before")[0], []);
  const afterAsset = useMemo(() => getImagesForSection("compare-after")[0], []);

  const [position, setPosition] = useState(55);
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const userInteractedRef = useRef(false);
  const nudgedRef = useRef(false);

  // Subtle auto-nudge once when first visible (disabled on interaction or reduced-motion)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || nudgedRef.current || userInteractedRef.current) {
          return;
        }
        nudgedRef.current = true;
        io.disconnect();

        timers = [
          window.setTimeout(() => !userInteractedRef.current && setPosition(65), 260),
          window.setTimeout(() => !userInteractedRef.current && setPosition(42), 900),
          window.setTimeout(() => !userInteractedRef.current && setPosition(55), 1550),
        ];
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (!beforeAsset || !afterAsset) return null;

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    userInteractedRef.current = true;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    userInteractedRef.current = true;
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setPosition((p) => Math.max(5, p - step));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setPosition((p) => Math.min(95, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="py-[var(--space-section)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2
            id="before-after-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1F2937] dark:text-[#F5F2EA]"
          >
            {t.beforeAfterTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#B6C4BC] mt-2 leading-relaxed">
            {t.beforeAfterSubtitle}
          </p>
        </div>

        {/* Full-container-width comparison stage: keeps 1122x1402 face + empty bowl/thali 100% uncropped & pixel-aligned */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full h-[440px] sm:h-[580px] lg:h-[680px] rounded-[24px] overflow-hidden border border-[#E5E7EB] dark:border-[#2C3F34] bg-[#14201A] select-none touch-pan-y cursor-ew-resize shadow-[0_24px_60px_-20px_rgba(20,32,26,0.28)]"
        >
          {/* AFTER Layer (base right side) */}
          <div className="absolute inset-0 bg-[#14201A]">
            <div aria-hidden="true" className="absolute inset-0 scale-110 blur-2xl opacity-45">
              <ResponsivePhoto asset={afterAsset} section="compare-after" decorative sizes="100vw" />
            </div>
            <div className="relative h-full w-full flex items-center justify-center">
              <ResponsivePhoto
                asset={afterAsset}
                section="compare-after"
                objectFit="contain"
                sizes="(max-width: 1023px) 92vw, 600px"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* BEFORE Layer (clipped left side matching exact geometry & alignment) */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className={`absolute inset-0 bg-[#14201A] ${
              dragging ? "" : "transition-[clip-path] duration-300 ease-out"
            }`}
          >
            <div aria-hidden="true" className="absolute inset-0 scale-110 blur-2xl opacity-45">
              <ResponsivePhoto asset={beforeAsset} section="compare-before" decorative sizes="100vw" />
            </div>
            <div className="relative h-full w-full flex items-center justify-center">
              <ResponsivePhoto
                asset={beforeAsset}
                section="compare-before"
                objectFit="contain"
                sizes="(max-width: 1023px) 92vw, 600px"
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-[#14201A]/85 border border-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-[#FFF8EE]">
            {t.beforeAfterBeforeLabel}
          </span>
          <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-[#1B5E20]/90 border border-[#F59E0B]/40 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-[#FFF8EE]">
            {t.beforeAfterAfterLabel}
          </span>

          {/* Saffron divider hairline */}
          <div
            aria-hidden="true"
            style={{ left: `${position}%` }}
            className={`pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 w-[2px] bg-[#F59E0B] shadow-[0_0_16px_rgba(245,158,11,0.7)] ${
              dragging ? "" : "transition-[left] duration-300 ease-out"
            }`}
          />

          {/* Accessible keyboard + touch drag handle */}
          <button
            type="button"
            role="slider"
            aria-label={t.beforeAfterAriaLabel}
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            onPointerDown={(e) => {
              e.stopPropagation();
              userInteractedRef.current = true;
              setDragging(true);
            }}
            style={{ left: `${position}%` }}
            className={`absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[#FFF8EE] text-[#14201A] border-2 border-[#F59E0B] shadow-[0_8px_24px_rgba(0,0,0,0.35)] flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B]/70 cursor-ew-resize ${
              dragging ? "" : "transition-[left] duration-300 ease-out"
            }`}
          >
            <MoveHorizontal className="h-5 w-5 text-[#1B5E20]" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-center text-base sm:text-lg font-medium text-[#1F2937] dark:text-[#F5F2EA]">
          {t.beforeAfterCaption}
        </p>
      </div>
    </section>
  );
}
