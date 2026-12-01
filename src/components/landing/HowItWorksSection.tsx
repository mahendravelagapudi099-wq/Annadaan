"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Bell, Clock, ShieldCheck } from "lucide-react";
import { getImageById, getImagesForSection } from "@/data/images";
import type { TranslationMap } from "@/lib/i18n";
import { ResponsivePhoto } from "./ResponsivePhoto";

interface HowItWorksSectionProps {
  t: TranslationMap;
}

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  const step1Photo = useMemo(() => getImageById("05-wedding-packing"), []);
  const step2BgPhoto = useMemo(
    () => getImagesForSection("story-step2-bg")[0] ?? step1Photo,
    [step1Photo]
  );
  const step3Photos = useMemo(() => getImagesForSection("story-step3"), []);

  const [activeStep, setActiveStep] = useState(0);
  const [step3Index, setStep3Index] = useState(0);
  const [railProgress, setRailProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [sectionEntered, setSectionEntered] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLOListElement | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manualLockUntilRef = useRef(0);

  const steps = [
    { number: "01", title: t.step1Title, desc: t.step1Desc },
    { number: "02", title: t.step2Title, desc: t.step2Desc },
    { number: "03", title: t.step3Title, desc: t.step3Desc },
  ];

  // Match viewport media query so mobile & desktop do not render duplicate offscreen <img> trees
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pre-warm lazy story images once section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSectionEntered(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Track active step as user scrolls right column steps on desktop
  useEffect(() => {
    if (!isDesktop || !("IntersectionObserver" in window)) return;
    const els = stepRefs.current.filter((el): el is HTMLLIElement => Boolean(el));
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualLockUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex ?? 0);
            setActiveStep(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isDesktop]);

  // Measure vertical progress line between dot 01 and dot 03 centers using transform: scaleY
  useEffect(() => {
    if (!isDesktop) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateProgress = () => {
      if (reduced.matches) {
        setRailProgress(1);
        return;
      }
      const firstDot = dotRefs.current[0];
      const lastDot = dotRefs.current[dotRefs.current.length - 1];
      if (!firstDot || !lastDot) return;

      const r1 = firstDot.getBoundingClientRect();
      const r2 = lastDot.getBoundingClientRect();
      const startY = r1.top + r1.height / 2 + window.scrollY;
      const endY = r2.top + r2.height / 2 + window.scrollY;
      const span = Math.max(1, endY - startY);
      const anchor = window.scrollY + window.innerHeight * 0.48;
      const p = Math.min(1, Math.max(0, (anchor - startY) / span));
      setRailProgress(p);
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [isDesktop]);

  // Gentle crossfade between step-3 delivery photos when step 3 is active (or on mobile card 3)
  useEffect(() => {
    if ((isDesktop && activeStep !== 2) || step3Photos.length <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setStep3Index(0);
      return;
    }

    const timer = window.setInterval(() => {
      setStep3Index((prev) => (prev + 1) % step3Photos.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isDesktop, activeStep, step3Photos.length]);

  const renderVisualPanel = (stepIndex: number) => (
    <div className="relative w-full aspect-[4/3] lg:aspect-[16/12] rounded-[24px] overflow-hidden border border-[#E5E7EB] dark:border-[#2C3F34] bg-[#F4EDE2] dark:bg-[#1D2B23] shadow-[0_20px_48px_-18px_rgba(20,32,26,0.22)]">
      {stepIndex === 0 && (
        <ResponsivePhoto
          asset={step1Photo}
          section="story-step1"
          eager={sectionEntered}
          sizes="(max-width: 767px) 100vw, 46vw"
        />
      )}

      {stepIndex === 1 && (
        <div className="relative w-full h-full flex items-center justify-center p-5 sm:p-8">
          <div className="absolute inset-0 scale-110 blur-[6px] brightness-[0.62]">
            <ResponsivePhoto
              asset={step2BgPhoto}
              section="story-step2-bg"
              eager={sectionEntered}
              decorative
              sizes="(max-width: 767px) 100vw, 46vw"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14201A]/75 via-[#14201A]/40 to-[#14201A]/45"
          />

          <div className="relative z-10 w-full max-w-sm rounded-[20px] border border-white/25 bg-[#FFF8EE]/95 dark:bg-[#14201A]/95 backdrop-blur-md p-5 sm:p-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)] text-[#1F2937] dark:text-[#F5F2EA]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3EC] dark:bg-[#1D2B23] border border-[#1B5E20]/20 dark:border-[#81C784]/30 px-2.5 py-1 text-[11px] font-semibold text-[#1B5E20] dark:text-[#81C784]">
                <Bell className="h-3 w-3" aria-hidden="true" />
                {t.mockAlertBadge}
              </span>
              <ShieldCheck
                className="h-4 w-4 text-[#2E7D32] dark:text-[#81C784]"
                aria-hidden="true"
              />
            </div>

            <p className="text-lg font-semibold text-[#1F2937] dark:text-[#F5F2EA] font-[family-name:var(--font-heading)]">
              {t.mockAlertTitle}
            </p>
            <p className="text-sm text-[#6B7280] dark:text-[#B6C4BC] mt-1">{t.mockAlertItems}</p>

            <div className="mt-4 pt-3 border-t border-[#E5E7EB] dark:border-[#2C3F34] flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A4A00] dark:text-[#F59E0B]">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.mockAlertWindow}</span>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center rounded-[12px] bg-[#1B5E20] text-white px-4 py-2 text-xs font-semibold"
              >
                {t.mockAlertClaim}
              </span>
            </div>

            <p className="text-[11px] text-[#6B7280] dark:text-[#B6C4BC] mt-3 leading-snug">
              {t.mockAlertNote}
            </p>
          </div>
        </div>
      )}

      {stepIndex === 2 && (
        <>
          {step3Photos.map((asset, idx) => (
            <div
              key={asset.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                idx === step3Index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <ResponsivePhoto
                asset={asset}
                section="story-step3"
                eager={sectionEntered}
                sizes="(max-width: 767px) 100vw, 46vw"
              />
            </div>
          ))}
        </>
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-[var(--space-section)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-14">
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#1F2937] dark:text-[#F5F2EA]"
          >
            {t.howItWorksTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] dark:text-[#B6C4BC] mt-3 leading-relaxed">
            {t.howItWorksSubtitle}
          </p>
        </div>

        {isDesktop ? (
          <div className="grid grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="col-span-6 sticky top-24">{renderVisualPanel(activeStep)}</div>

            <div className="col-span-6 relative">
              <div
                aria-hidden="true"
                className="absolute left-5 top-9 bottom-9 w-[2px] bg-[#E5E7EB] dark:bg-[#2C3F34] rounded-full overflow-hidden"
              >
                <div
                  style={{ transform: `scaleY(${railProgress})` }}
                  className="w-full h-full bg-gradient-to-b from-[#1B5E20] via-[#2E7D32] to-[#F59E0B] origin-top transition-transform duration-75"
                />
              </div>

              <ol ref={listRef} className="space-y-8 lg:space-y-20 py-4">
                {steps.map((step, index) => {
                  const isActive = activeStep === index;
                  return (
                    <li
                      key={step.number}
                      data-step-index={index}
                      ref={(el) => {
                        stepRefs.current[index] = el;
                      }}
                      aria-current={isActive ? "step" : undefined}
                      className="relative pl-14 lg:pl-16 min-h-[160px] lg:min-h-[210px] flex flex-col justify-center"
                    >
                      <span
                        ref={(el) => {
                          dotRefs.current[index] = el;
                        }}
                        aria-hidden="true"
                        className={`absolute left-0 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full border-2 flex items-center justify-center text-xs font-bold tabular-nums transition-colors duration-200 ${
                          isActive
                            ? "bg-[#1B5E20] border-[#F59E0B] text-white dark:bg-[#2E7D32]"
                            : "bg-[#FFF8EE] dark:bg-[#14201A] border-[#E5E7EB] dark:border-[#2C3F34] text-[#6B7280] dark:text-[#B6C4BC]"
                        }`}
                      >
                        {step.number}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          manualLockUntilRef.current = Date.now() + 750;
                          setActiveStep(index);
                          stepRefs.current[index]?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }}
                        className={`text-left rounded-[20px] p-5 lg:p-6 border transition-[border-color,background-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer ${
                          isActive
                            ? "bg-white dark:bg-[#1D2B23] border-[#1B5E20]/30 dark:border-[#F59E0B]/50 shadow-[0px_8px_24px_-10px_rgba(27,94,32,0.18)]"
                            : "bg-white/55 dark:bg-[#1D2B23]/55 border-[#E5E7EB] dark:border-[#2C3F34] hover:bg-white dark:hover:bg-[#1D2B23]"
                        }`}
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#9A4A00] dark:text-[#F59E0B] tabular-nums block mb-1.5">
                          {step.number}
                        </span>
                        <h3 className="text-xl lg:text-2xl font-semibold text-[#1F2937] dark:text-[#F5F2EA]">
                          {step.title}
                        </h3>
                        <p className="text-sm lg:text-base text-[#6B7280] dark:text-[#B6C4BC] mt-2 leading-relaxed max-w-[54ch]">
                          {step.desc}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        ) : (
          <ol className="grid grid-cols-1 gap-6">
            {steps.map((step, index) => (
              <li
                key={step.number}
                className="rounded-[24px] border border-[#E5E7EB] dark:border-[#2C3F34] bg-white dark:bg-[#1D2B23] p-4 shadow-[0_8px_24px_-12px_rgba(31,41,55,0.12)] space-y-4"
              >
                {renderVisualPanel(index)}
                <div className="px-1 pb-1">
                  <span className="text-xs font-semibold text-[#9A4A00] dark:text-[#F59E0B] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-semibold text-[#1F2937] dark:text-[#F5F2EA] mt-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] dark:text-[#B6C4BC] mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
