"use client";

import React from "react";
import Link from "next/link";
import type { TranslationMap } from "@/lib/i18n";
import type { Locale } from "@/types/annadaan";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const HYDERABAD_SERVICE_AREAS = [
  "Madhapur",
  "Banjara Hills",
  "Secunderabad",
  "Kukatpally",
  "Gachibowli",
] as const;

interface LandingFooterProps {
  t: TranslationMap;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function LandingFooter({ t, locale, onLocaleChange }: LandingFooterProps) {
  return (
    <footer className="bg-[#14201A] text-[#FFF8EE] border-t border-white/10 pt-14 pb-[72px]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-circle-transparent.webp"
                alt="Annadaan logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain shrink-0"
              />
              <div>
                <p className="text-lg font-semibold text-[#FFF8EE] font-[family-name:var(--font-heading)] leading-tight">
                  {t.appName}
                </p>
                <p className="text-xs text-[#F59E0B] font-medium">{t.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-[#B6C4BC] leading-relaxed max-w-[38ch]">
              {t.brandMotif}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B6C4BC] mb-3.5">
              {t.footerQuickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#how-it-works"
                  className="text-[#FFF8EE]/90 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
                >
                  {t.navHowItWorks}
                </a>
              </li>
              <li>
                <a
                  href="#where-we-serve"
                  className="text-[#FFF8EE]/90 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
                >
                  {t.navWhereWeServe}
                </a>
              </li>
              <li>
                <a
                  href="#food-safety"
                  className="text-[#FFF8EE]/90 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
                >
                  {t.navFoodSafety}
                </a>
              </li>
              <li>
                <Link
                  href="/impact"
                  className="text-[#FFF8EE]/90 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
                >
                  {t.footerImpactLedger}
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-[#FFF8EE]/90 hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
                >
                  {t.footerSignIn}
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B6C4BC] mb-3.5">
              {t.footerAreasTitle}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {HYDERABAD_SERVICE_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#FFF8EE]"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Language Switcher */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B6C4BC] mb-3.5">
              {t.footerLanguageTitle}
            </h3>
            <LanguageSwitcher locale={locale} onChange={onLocaleChange} variant="footer" />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B6C4BC]">
          <p>{t.footerCopyright}</p>
          <p>{t.cityName}</p>
        </div>
      </div>
    </footer>
  );
}
