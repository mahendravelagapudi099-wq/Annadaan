"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Clock, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import type { TranslationMap } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";

interface FoodSafetySectionProps {
  t: TranslationMap;
}

const RADIUS = 88;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
// 4 hours represented out of a 6-hour safety arc (~67%)
const TARGET_PROGRESS = 4 / 6;

export function FoodSafetySection({ t }: FoodSafetySectionProps) {
  const ringContainerRef = useRef<HTMLDivElement | null>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = ringContainerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilled(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setFilled(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const strokeOffset = filled
    ? CIRCUMFERENCE * (1 - TARGET_PROGRESS)
    : CIRCUMFERENCE;

  const rules = [
    { icon: ShieldCheck, text: t.safetyRule1 },
    { icon: Clock, text: t.safetyRule2 },
    { icon: Lock, text: t.safetyRule3 },
  ];

  return (
    <section
      id="food-safety"
      aria-labelledby="food-safety-heading"
      className="py-[var(--space-section)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#1B5E20]/15 dark:border-[#2C3F34] bg-[#EBF3EC] dark:bg-[#1D2B23] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-[0_12px_36px_-18px_rgba(27,94,32,0.18)]">
          {/* Left Column: 4-hour safe-window animated ring */}
          <div
            ref={ringContainerRef}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
              <svg
                viewBox="0 0 220 220"
                className="w-full h-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="110"
                  cy="110"
                  r={RADIUS}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-[#1B5E20]/12 dark:text-white/10"
                />
                <circle
                  cx="110"
                  cy="110"
                  r={RADIUS}
                  fill="none"
                  stroke="url(#safety-ring-gradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeOffset}
                  className="transition-[stroke-dashoffset] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                />
                <defs>
                  <linearGradient id="safety-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1B5E20" />
                    <stop offset="65%" stopColor="#2E7D32" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="text-4xl sm:text-5xl font-bold text-[#1B5E20] dark:text-[#FFF8EE] tabular-nums font-[family-name:var(--font-heading)] leading-none">
                  {t.safetyWindowValue}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#1B5E20] dark:text-[#B6C4BC] mt-2 leading-snug max-w-[14ch]">
                  {t.safetyWindowLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Food Safety Rules */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2
                id="food-safety-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1B5E20] dark:text-[#F5F2EA]"
              >
                {t.safetyTitle}
              </h2>
              <p className="text-base sm:text-lg text-[#2E5434] dark:text-[#B6C4BC] mt-2.5 max-w-[60ch] leading-relaxed">
                {t.safetySubtitle}
              </p>
            </div>

            <ul className="space-y-4">
              {rules.map((rule) => {
                const Icon = rule.icon;
                return (
                  <li
                    key={rule.text}
                    className="flex items-start gap-4 rounded-[16px] bg-white/85 dark:bg-[#14201A]/75 border border-[#1B5E20]/10 dark:border-[#2C3F34] p-4"
                  >
                    <span className="h-10 w-10 rounded-[12px] bg-[#EBF3EC] dark:bg-[#233329] text-[#1B5E20] dark:text-[#F59E0B] inline-flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1F2937] dark:text-[#F5F2EA] leading-relaxed pt-1">
                      {rule.text}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="pt-1">
              <Link href="/login">
                <Button variant="primary" size="lg">
                  <span>{t.ctaJoinNetwork}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
