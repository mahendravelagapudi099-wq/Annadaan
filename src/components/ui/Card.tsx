import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "sm" | "md" | "lg";
}

const PADDING_MAP = {
  sm: "p-3.5",
  md: "p-5",
  lg: "p-6",
};

export function Card({ padding = "md", className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white dark:bg-[#191B19] border border-[#E6E3DC] dark:border-[#2A2D2A] shadow-[0_1px_3px_rgba(28,31,29,0.04)] ${PADDING_MAP[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
