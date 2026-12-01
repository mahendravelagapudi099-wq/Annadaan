import React from "react";
import { UtensilsCrossed } from "lucide-react";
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
    <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-[#E5E7EB] dark:border-gray-700 bg-white/70 dark:bg-gray-900/60 p-8 my-4">
      <div className="h-14 w-14 rounded-full bg-[#E8F5E9] dark:bg-emerald-950 flex items-center justify-center text-[#2E7D32] dark:text-emerald-300 mb-4">
        {icon ?? <UtensilsCrossed className="h-7 w-7" aria-hidden="true" />}
      </div>
      <h3 className="text-base font-bold text-[#1F2937] dark:text-white mb-1">{title}</h3>
      <p className="text-sm text-[#6B7280] dark:text-gray-400 max-w-sm mb-5">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
