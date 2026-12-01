import React from "react";

export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-[#EAE7E0] dark:bg-[#232523] ${className}`}
      aria-hidden="true"
    />
  );
}

export function DonationCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#191B19] border border-[#E6E3DC] dark:border-[#2A2D2A] p-5 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <Skeleton className="h-4 w-56" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-7 w-24" />
      </div>
    </div>
  );
}
