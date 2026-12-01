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
    "bg-[#1B5E20] hover:bg-[#2E7D32] text-white shadow-[0_2px_8px_rgba(27,94,32,0.18)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] focus-visible:ring-[#F59E0B]",
  secondary:
    "bg-transparent hover:bg-[#1B5E20]/8 text-[#1B5E20] border border-[#1B5E20]/30 hover:border-[#1B5E20] dark:text-[#E5F2E6] dark:border-[#81C784]/45 dark:hover:bg-[#1D2B23] focus-visible:ring-[#F59E0B]",
  danger:
    "bg-[#B91C1C] hover:bg-[#991B1B] text-white focus-visible:ring-[#F59E0B]",
  ghost:
    "bg-transparent hover:bg-[#1F2937]/5 dark:hover:bg-white/10 text-[#1F2937] dark:text-[#F5F2EA] focus-visible:ring-[#F59E0B]",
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
  const heightClass =
    size === "lg" ? "min-h-[52px] px-6 py-3 text-base" : "min-h-[48px] px-5 py-2.5 text-sm";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-[12px] font-medium transition-[transform,background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EE] dark:focus-visible:ring-offset-[#14201A] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer ${heightClass} ${widthClass} ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
