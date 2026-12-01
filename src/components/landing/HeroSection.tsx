"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Clock, ShieldCheck, Users } from "lucide-react";
import { getImageById } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import type { Locale } from "@/types/annadaan";
import { Button } from "@/components/ui/Button";
import { ResponsivePhoto } from "./ResponsivePhoto";

interface HeroSectionProps {
  t: TranslationMap;
  locale: Locale;
}

export function HeroSection({ t, locale }: HeroSectionProps) {
  const mainAsset = getImageById("01-hero-volunteer");
  const packingAsset = getImageById("05-wedding-packing");
  const elderlyAsset = getImageById("10-elderly-home");

  const magneticRef = useRef<HTMLDivElement | null>(null);
  const [magnetOffset, setMagnetOffset] = useState({ x: 0, y: 0 });
  const [canMagnet, setCanMagnet] = useState(false);

  useEffect(() => {
    const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanMagnet(pointerFine.matches && !reduced.matches);
    sync();
    pointerFine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      pointerFine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !magneticRef.current) return;
    const rect = magneticRef.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 5;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 4;
    setMagnetOffset({ x: dx, y: dy });
  };

  const resetMagnet = () => setMagnetOffset({ x: 0, y: 0 });

  const isIndic = locale !== "en";
  const headlineSize = isIndic
    ? "text-[clamp(2.125rem,4.3vw,4.5rem)] leading-[1.15]"
    : "text-[clamp(2.5rem,5.2vw,5.25rem)] leading-[1.03]";

  const words = t.heroHeadline.split(" ");

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative min-h-[calc(100svh-76px)] flex flex-col justify-between pt-8 pb-6 sm:pt-12 lg:pt-14 lg:pb-8"
    >
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Copy Column (390: order-2 below photo; 768+: order-1 above photo; 1024+: left 5 cols) */}
          <div className="order-2 md:order-1 lg:col-span-5 space-y-6">
            <h1
              id="hero-headline"
              className={`font-bold tracking-[-0.03em] text-[#1F2937] dark:text-[#F5F2EA] ${headlineSize}`}
            >
              {words.map((word, idx) => (
                <React.Fragment key={`${word}-${idx}`}>
                  <span className="inline-block transition-transform duration-500 ease-out">
                    {word}
                  </span>
                  {idx < words.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#B6C4BC] max-w-[60ch] leading-relaxed">
              {t.heroSubheadline}
            </p>

            <div
              id="hero-primary-cta-group"
              className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-3 pt-1"
            >
              <div
                ref={magneticRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetMagnet}
                style={{
                  transform: canMagnet
                    ? `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`
                    : undefined,
                }}
                className="flex transition-transform duration-150 ease-out"
              >
                <Link href="/login?role=donor" className="flex w-full">
                  <Button variant="primary" size="lg" fullWidth className="whitespace-nowrap">
                    <span>{t.ctaDonate}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Button>
                </Link>
              </div>

              <Link href="/login?role=receiver" className="flex flex-1">
                <Button variant="secondary" size="lg" fullWidth className="leading-snug">
                  <span>{t.ctaReceiveVolunteer}</span>
                </Button>
              </Link>
            </div>

            {/* Trust chips */}
            <ul
              aria-label="Key safety and verification pillars"
              className="flex flex-wrap items-center gap-2.5 pt-2"
            >
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] dark:border-[#2C3F34] bg-white/80 dark:bg-[#1D2B23] px-3 py-1.5 text-xs font-medium text-[#1F2937] dark:text-[#F5F2EA]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1B5E20] dark:text-[#81C784] shrink-0" aria-hidden="true" />
                <span>{t.trustChipNgos}</span>
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] dark:border-[#2C3F34] bg-white/80 dark:bg-[#1D2B23] px-3 py-1.5 text-xs font-medium text-[#1F2937] dark:text-[#F5F2EA]">
                <Clock className="h-3.5 w-3.5 text-[#9A4A00] dark:text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span>{t.trustChipSafety}</span>
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] dark:border-[#2C3F34] bg-white/80 dark:bg-[#1D2B23] px-3 py-1.5 text-xs font-medium text-[#1F2937] dark:text-[#F5F2EA]">
                <Users className="h-3.5 w-3.5 text-[#2E7D32] dark:text-[#81C784] shrink-0" aria-hidden="true" />
                <span>{t.trustChipVolunteers}</span>
              </li>
            </ul>
          </div>

          {/* Layered Image Composition (390: order-1 above text; 768: order-2; 1024+: right 7 cols) */}
          <div className="order-1 md:order-2 lg:col-span-7 relative pb-6 sm:pb-10 lg:pb-6">
            <div className="relative rounded-[24px] overflow-hidden border border-[#E5E7EB] dark:border-[#2C3F34] bg-[#EBF3EC] dark:bg-[#1D2B23] aspect-[16/10] sm:aspect-[16/9.5] shadow-[0_2.8px_2.2px_rgba(0,0,0,0.034),0_6.7px_5.3px_rgba(0,0,0,0.048),0_12.5px_10px_rgba(0,0,0,0.06),0_22.3px_17.9px_rgba(0,0,0,0.072),0_41.8px_33.4px_rgba(0,0,0,0.086)]">
              <ResponsivePhoto
                asset={mainAsset}
                section="hero-main"
                eager
                sizes="(max-width: 1023px) 100vw, 56vw"
                imgClassName="hero-slow-zoom"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14201A]/35 to-transparent"
              />
            </div>

            {/* Depth Card 1: Top-right elderly home community meal */}
            <div className="hidden lg:block absolute -top-5 -right-3 w-44 xl:w-48 aspect-[16/10] rounded-[20px] overflow-hidden border-2 border-[#FFF8EE] dark:border-[#14201A] shadow-[0_12px_28px_-8px_rgba(20,32,26,0.28)] bg-[#EBF3EC] dark:bg-[#1D2B23] rotate-1">
              <ResponsivePhoto
                asset={elderlyAsset}
                section="hero-secondary"
                eager
                sizes="200px"
              />
            </div>

            {/* Depth Card 2: Bottom-left wedding food packing */}
            <div className="hidden sm:block absolute -bottom-3 left-4 lg:-left-5 w-40 sm:w-48 xl:w-52 aspect-[16/10] rounded-[20px] overflow-hidden border-2 border-[#FFF8EE] dark:border-[#14201A] shadow-[0_16px_32px_-10px_rgba(20,32,26,0.32)] bg-[#EBF3EC] dark:bg-[#1D2B23] -rotate-1">
              <ResponsivePhoto
                asset={packingAsset}
                section="hero-secondary"
                eager
                sizes="220px"
              />
            </div>

            {/* Floating generic live status card with pulsing green dot (no invented numbers) */}
            <div className="absolute bottom-0 right-3 sm:right-6 z-10 rounded-[16px] border border-[#E5E7EB] dark:border-[#2C3F34] bg-white/95 dark:bg-[#1D2B23]/95 backdrop-blur-md px-4 py-2.5 shadow-[0_12px_30px_-8px_rgba(20,32,26,0.2)] flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="pulse-beacon absolute inline-flex h-full w-full rounded-full bg-[#2E7D32]" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2E7D32] dark:bg-[#4CAF50]" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#1F2937] dark:text-[#F5F2EA] whitespace-nowrap">
                {t.heroStatusReady}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="hidden sm:flex justify-center pt-4">
        <a
          href="#how-it-works"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] dark:text-[#B6C4BC] hover:text-[#1B5E20] dark:hover:text-[#F59E0B] transition-colors rounded-full px-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <span>{t.scrollExplore}</span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
