"use client";

import React from "react";
import { Globe } from "lucide-react";
import { LOCALE_LABELS } from "@/lib/i18n";
import type { Locale } from "@/types/annadaan";

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
}

export function LanguageSwitcher({ locale, onChange }: LanguageSwitcherProps) {
  return (
    <label className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3DC] dark:border-[#2A2D2A] bg-white dark:bg-[#191B19] px-2.5 min-h-[44px] text-xs font-medium text-[#1C1F1D] dark:text-[#F3F4F1]">
      <Globe className="h-4 w-4 text-[#2D5A3D] dark:text-[#86B896]" aria-hidden="true" />
      <span className="sr-only">Select language</span>
      <select
        value={locale}
        onChange={(e) => onChange(e.target.value as Locale)}
        aria-label="Language"
        className="bg-transparent focus:outline-none cursor-pointer pr-1"
      >
        {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
          <option key={code} value={code} className="bg-white dark:bg-[#191B19]">
            {LOCALE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
