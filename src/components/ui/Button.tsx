"use client";

import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#2E7D32] hover:bg-[#1B5E20] text-white shadow-sm focus-visible:ring-[#2E7D32]",
  secondary:
    "bg-[#E8F5E9] hover:bg-[#D7EED9] text-[#1B5E20] border border-[#2E7D32]/20 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-800",
  danger:
    "bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-sm focus-visible:ring-[#DC2626]",
  ghost:
    "bg-transparent hover:bg-black/5 dark:hover:bg-white/10 text-[#1F2937] dark:text-gray-100",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const heightClass = size === "lg" ? "min-h-[52px] px-6 text-base" : "min-h-[48px] px-5 text-sm";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${heightClass} ${widthClass} ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
