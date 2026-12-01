"use client";

import React from "react";
import { Globe } from "lucide-react";
import { LOCALE_LABELS } from "@/lib/i18n";
import type { Locale } from "@/types/annadaan";

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
  variant?: "default" | "footer";
}

export function LanguageSwitcher({
  locale,
  onChange,
  variant = "default",
}: LanguageSwitcherProps) {
  const surfaceClass =
    variant === "footer"
      ? "border-white/20 bg-white/10 text-[#FFF8EE]"
      : "border-[#E5E7EB] dark:border-[#2C3F34] bg-white dark:bg-[#1D2B23] text-[#1F2937] dark:text-[#F5F2EA]";

  const iconClass =
    variant === "footer"
      ? "text-[#F59E0B]"
      : "text-[#1B5E20] dark:text-[#81C784]";

  return (
    <label
      className={`inline-flex items-center gap-1.5 rounded-[12px] border px-3 min-h-[44px] text-xs font-medium focus-within:ring-2 focus-within:ring-[#F59E0B] focus-within:ring-offset-2 focus-within:ring-offset-[#FFF8EE] dark:focus-within:ring-offset-[#14201A] ${surfaceClass}`}
    >
      <Globe className={`h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
      <span className="sr-only">Select language</span>
      <select
        value={locale}
        onChange={(e) => onChange(e.target.value as Locale)}
        aria-label="Language"
        className="bg-transparent focus:outline-none cursor-pointer pr-1 text-xs font-medium"
      >
        {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
          <option
            key={code}
            value={code}
            className="bg-white text-[#1F2937] dark:bg-[#1D2B23] dark:text-[#F5F2EA]"
          >
            {LOCALE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
