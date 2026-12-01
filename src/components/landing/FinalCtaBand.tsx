"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImagesForSection } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { AlgorithmicSteamCanvas } from "./AlgorithmicSteamCanvas";

interface FinalCtaBandProps {
  t: TranslationMap;
}

export function FinalCtaBand({ t }: FinalCtaBandProps) {
  const bgAsset = getImagesForSection("cta-bg")[0];

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative w-full overflow-hidden bg-[#14201A] py-20 sm:py-24 lg:py-28"
    >
      {bgAsset && (
        <div className="absolute inset-0 z-0">
          <ResponsivePhoto
            asset={bgAsset}
            section="cta-bg"
            decorative
            sizes="100vw"
            imgClassName="opacity-45"
          />
        </div>
      )}

      {/* Deep green editorial overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#14201A]/95 via-[#1B5E20]/82 to-[#14201A]/90"
      />

      {/* Single subtle algorithmic steam curve flow-field layer */}
      <AlgorithmicSteamCanvas />

      <div className="relative z-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <h2
          id="final-cta-heading"
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FFF8EE] max-w-[20ch] leading-[1.08]"
        >
          {t.finalCtaTitle}
        </h2>
        <p className="text-base sm:text-lg text-[#E2ECE4] mt-4 max-w-[56ch] leading-relaxed">
          {t.finalCtaSubtitle}
        </p>

        <div className="mt-8">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-[12px] bg-[#F59E0B] hover:bg-[#FBBF24] text-[#14201A] font-semibold text-base shadow-[0_12px_32px_-8px_rgba(245,158,11,0.45)] transition-[transform,background-color] duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14201A]"
          >
            <span>{t.ctaJoinNetwork}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
