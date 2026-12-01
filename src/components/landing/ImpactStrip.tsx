"use client";

import React from "react";
import type { TranslationMap } from "@/lib/i18n";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface ImpactStripProps {
  t: TranslationMap;
  mealsSaved: number;
  donationsCompleted: number;
  partnersJoined: number;
}

export function ImpactStrip({
  t,
  mealsSaved,
  donationsCompleted,
  partnersJoined,
}: ImpactStripProps) {
  const isPilotScale = mealsSaved < 500 || donationsCompleted < 20;

  return (
    <section
      aria-label={isPilotScale ? t.pilotBadge : t.liveNetworkBadge}
      className="py-6 sm:py-8"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-[#E5E7EB] dark:border-[#2C3F34] bg-white dark:bg-[#1D2B23] px-5 py-6 sm:px-8 sm:py-7 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.03),0px_8px_20px_-10px_rgba(31,41,55,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]"
              />
              <p className="text-sm font-semibold text-[#1B5E20] dark:text-[#F59E0B] tracking-tight">
                {isPilotScale ? t.pilotBadge : t.liveNetworkBadge}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 lg:gap-12 flex-1 lg:max-w-3xl">
              <div className="border-l border-[#E5E7EB] dark:border-[#2C3F34] pl-3 sm:pl-5 first:border-l-0 first:pl-0">
                <p className="text-2xl sm:text-4xl font-bold text-[#1B5E20] dark:text-[#F59E0B] tabular-nums leading-none">
                  <AnimatedCounter value={mealsSaved} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#6B7280] dark:text-[#B6C4BC] mt-2 leading-snug">
                  {t.mealsSaved}
                </p>
              </div>

              <div className="border-l border-[#E5E7EB] dark:border-[#2C3F34] pl-3 sm:pl-5">
                <p className="text-2xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#F5F2EA] tabular-nums leading-none">
                  <AnimatedCounter value={donationsCompleted} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#6B7280] dark:text-[#B6C4BC] mt-2 leading-snug">
                  {t.donationsCompleted}
                </p>
              </div>

              <div className="border-l border-[#E5E7EB] dark:border-[#2C3F34] pl-3 sm:pl-5">
                <p className="text-2xl sm:text-4xl font-bold text-[#1F2937] dark:text-[#F5F2EA] tabular-nums leading-none">
                  <AnimatedCounter value={partnersJoined} />
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#6B7280] dark:text-[#B6C4BC] mt-2 leading-snug">
                  {t.partnersJoined}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
