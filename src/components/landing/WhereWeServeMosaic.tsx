"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { getImagesForSection } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import { ResponsivePhoto } from "./ResponsivePhoto";

interface WhereWeServeMosaicProps {
  t: TranslationMap;
}

export function WhereWeServeMosaic({ t }: WhereWeServeMosaicProps) {
  const tiles = useMemo(() => getImagesForSection("mosaic"), []);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const getCaption = (captionKey?: keyof TranslationMap): string => {
    if (!captionKey) return "";
    const val = t[captionKey];
    return typeof val === "string" ? val : "";
  };

  useEffect(() => {
    if (openIndex === null) return;
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
      } else if (e.key === "ArrowRight") {
        setOpenIndex((prev) => (prev === null ? null : (prev + 1) % tiles.length));
      } else if (e.key === "ArrowLeft") {
        setOpenIndex((prev) =>
          prev === null ? null : (prev - 1 + tiles.length) % tiles.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [openIndex, tiles.length]);

  const closeLightbox = () => {
    const idx = openIndex;
    setOpenIndex(null);
    if (idx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  };

  // Asymmetric 12-column grid layout: renders 1 large + 3 smaller for 4 tiles,
  // and scales gracefully for any future tiles added to src/data/images.ts.
  const getTileSpanClass = (idx: number, total: number): string => {
    if (idx === 0) {
      return "md:col-span-6 md:row-span-2 min-h-[300px] md:min-h-[500px] lg:min-h-[540px]";
    }
    if (idx === 1) {
      return "md:col-span-6 min-h-[240px] lg:min-h-[260px]";
    }
    if (total === 4 && (idx === 2 || idx === 3)) {
      return "md:col-span-3 min-h-[240px] lg:min-h-[264px]";
    }
    if (idx % 3 === 0) {
      return "md:col-span-6 min-h-[250px]";
    }
    return "md:col-span-3 min-h-[250px]";
  };

  const activeAsset = openIndex !== null ? tiles[openIndex] : null;

  return (
    <section
      id="where-we-serve"
      aria-labelledby="where-we-serve-heading"
      className="py-[var(--space-section)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 lg:mb-12">
          <h2
            id="where-we-serve-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1F2937] dark:text-[#F5F2EA]"
          >
            {t.whereWeServeTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#B6C4BC] mt-3 leading-relaxed">
            {t.whereWeServeSubtitle}
          </p>
        </div>

        {/* 390px: swipeable horizontal snap row; 768px+: 12-col asymmetric bento */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 md:pb-0 md:grid md:grid-cols-12 md:gap-5 md:overflow-visible">
          {tiles.map((asset, idx) => {
            const caption = getCaption(asset.captionKey);
            const spanClass = getTileSpanClass(idx, tiles.length);

            return (
              <button
                key={asset.id}
                ref={(el) => {
                  triggerRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setOpenIndex(idx)}
                aria-label={`${caption || asset.alt} — open larger view`}
                className={`group relative shrink-0 w-[82vw] sm:w-[60vw] md:w-auto snap-start rounded-[24px] overflow-hidden border border-[#E5E7EB] dark:border-[#2C3F34] bg-[#EBF3EC] dark:bg-[#1D2B23] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EE] dark:focus-visible:ring-offset-[#14201A] cursor-pointer shadow-[0_8px_24px_-12px_rgba(20,32,26,0.18)] ${spanClass}`}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <ResponsivePhoto
                    asset={asset}
                    section="mosaic"
                    sizes={idx === 0 || idx === 1 ? "(max-width: 767px) 84vw, 48vw" : "(max-width: 767px) 84vw, 24vw"}
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                  />
                </div>

                {/* Readable scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#14201A]/85 via-[#14201A]/35 to-transparent transition-opacity duration-200"
                />

                <div className="relative z-10 h-full min-h-[inherit] p-5 flex items-end justify-between gap-2">
                  <span className="text-base sm:text-lg font-semibold text-[#FFF8EE] font-[family-name:var(--font-heading)] transition-transform duration-200 md:translate-y-0.5 md:group-hover:translate-y-0">
                    {caption}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 rounded-full bg-black/45 border border-white/25 text-[#FFF8EE] inline-flex items-center justify-center opacity-85 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200 shrink-0"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox */}
      {activeAsset && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getCaption(activeAsset.captionKey) || activeAsset.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#14201A]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-[24px] overflow-hidden border border-white/15 bg-[#1D2B23] shadow-2xl"
          >
            <div className="relative aspect-[16/10] max-h-[75vh] w-full bg-[#14201A]">
              <ResponsivePhoto
                asset={activeAsset}
                section="mosaic"
                objectFit="contain"
                sizes="90vw"
              />
            </div>

            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 bg-[#1D2B23] text-[#FFF8EE] border-t border-white/10">
              <div className="min-w-0 flex-1">
                <p className="text-base sm:text-lg font-semibold font-[family-name:var(--font-heading)]">
                  {getCaption(activeAsset.captionKey)}
                </p>
                <p className="text-xs sm:text-sm text-[#B6C4BC] mt-0.5 line-clamp-2">
                  {activeAsset.alt}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((openIndex - 1 + tiles.length) % tiles.length)
                  }
                  aria-label={t.lightboxPrev}
                  className="min-h-[44px] min-w-[44px] rounded-[12px] border border-white/20 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenIndex((openIndex + 1) % tiles.length)}
                  aria-label={t.lightboxNext}
                  className="min-h-[44px] min-w-[44px] rounded-[12px] border border-white/20 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.lightboxClose}
                  className="min-h-[44px] min-w-[44px] rounded-[12px] bg-[#F59E0B] text-[#14201A] font-semibold hover:bg-[#FBBF24] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
