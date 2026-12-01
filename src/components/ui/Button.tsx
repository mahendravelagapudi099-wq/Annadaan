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
    "bg-[#2D5A3D] hover:bg-[#234730] text-white focus-visible:ring-[#2D5A3D]",
  secondary:
    "bg-[#EDF3EE] hover:bg-[#E1ECE3] text-[#1F422B] border border-[#2D5A3D]/15 dark:bg-[#1C2A21] dark:text-[#CBE0D0] dark:border-[#2D5A3D]/40",
  danger:
    "bg-[#B91C1C] hover:bg-[#991B1B] text-white focus-visible:ring-[#B91C1C]",
  ghost:
    "bg-transparent hover:bg-[#1C1F1D]/5 dark:hover:bg-white/10 text-[#1C1F1D] dark:text-[#F3F4F1]",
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
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${heightClass} ${widthClass} ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
