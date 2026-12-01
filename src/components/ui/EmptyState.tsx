import React from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-[#E6E3DC] dark:border-[#2A2D2A] bg-white/80 dark:bg-[#191B19]/80 p-8 my-4">
      {icon ? (
        <div className="h-14 w-14 rounded-full bg-[#EDF3EE] dark:bg-[#1C2A21] flex items-center justify-center text-[#2D5A3D] dark:text-[#86B896] mb-4">
          {icon}
        </div>
      ) : (
        <div className="h-24 w-24 rounded-2xl overflow-hidden border border-[#E6E3DC] dark:border-[#2A2D2A] mb-4 bg-[#FAF8F4]">
          <img
            src="/images/empty-bowl.jpg"
            alt="Minimalist ceramic serving bowl illustration"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#1C1F1D] dark:text-[#F3F4F1] mb-1">{title}</h3>
      <p className="text-sm text-[#5F6560] dark:text-[#9CA39D] max-w-sm mb-5">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
