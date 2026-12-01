import React from "react";
import type { DonationStatus } from "@/types/annadaan";

const STATUS_STYLES: Record<DonationStatus, { label: string; classes: string }> = {
  posted: {
    label: "Posted",
    classes: "bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/30 dark:bg-amber-950/60 dark:text-amber-300",
  },
  claimed: {
    label: "Claimed",
    classes: "bg-blue-50 text-[#2563EB] border-blue-200 dark:bg-blue-950/60 dark:text-blue-300",
  },
  volunteer_assigned: {
    label: "Volunteer Assigned",
    classes: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  picked_up: {
    label: "Picked Up",
    classes: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300",
  },
  delivered: {
    label: "Delivered",
    classes: "bg-[#E8F5E9] text-[#2E7D32] border-[#2E7D32]/30 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  completed: {
    label: "Completed",
    classes: "bg-emerald-100 text-[#16A34A] border-emerald-300 dark:bg-emerald-900/60 dark:text-emerald-200",
  },
  expired: {
    label: "Expired",
    classes: "bg-red-50 text-[#DC2626] border-red-200 dark:bg-red-950/60 dark:text-red-300",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-gray-100 text-[#6B7280] border-gray-200 dark:bg-gray-800 dark:text-gray-400",
  },
};

export function StatusBadge({ status }: { status: DonationStatus }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.posted;
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${style.classes}`}
    >
      {style.label}
    </span>
  );
}
