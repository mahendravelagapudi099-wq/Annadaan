import React from "react";
import type { DonationStatus } from "@/types/annadaan";

const STATUS_STYLES: Record<DonationStatus, { label: string; classes: string }> = {
  posted: {
    label: "Posted",
    classes: "bg-[#FBF4EB] text-[#8A4F14] border-[#E8D5BD] dark:bg-[#292015] dark:text-[#E5B887] dark:border-[#4A3822]",
  },
  claimed: {
    label: "Claimed",
    classes: "bg-[#EFF4FA] text-[#294E7A] border-[#D3DFEE] dark:bg-[#18222E] dark:text-[#A4C2E6] dark:border-[#2B3D52]",
  },
  volunteer_assigned: {
    label: "Volunteer Assigned",
    classes: "bg-[#F3F2F8] text-[#453E73] border-[#DDD9EC] dark:bg-[#211E30] dark:text-[#C0B9E3] dark:border-[#373252]",
  },
  picked_up: {
    label: "Picked Up",
    classes: "bg-[#EDF3EE] text-[#234730] border-[#CEE0D2] dark:bg-[#1A291F] dark:text-[#A7CBB1] dark:border-[#2B4534]",
  },
  delivered: {
    label: "Delivered",
    classes: "bg-[#EDF3EE] text-[#234730] border-[#CEE0D2] dark:bg-[#1A291F] dark:text-[#A7CBB1] dark:border-[#2B4534]",
  },
  completed: {
    label: "Completed",
    classes: "bg-[#2D5A3D] text-white border-[#2D5A3D] dark:bg-[#2D5A3D] dark:text-[#FAF8F4]",
  },
  expired: {
    label: "Expired",
    classes: "bg-[#FDF1F1] text-[#991B1B] border-[#F2D0D0] dark:bg-[#2E1919] dark:text-[#E6A3A3] dark:border-[#4F2929]",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-[#F3F2EE] text-[#5F6560] border-[#E6E3DC] dark:bg-[#232523] dark:text-[#9CA39D] dark:border-[#343834]",
  },
};

export function StatusBadge({ status }: { status: DonationStatus }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.posted;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.classes}`}
    >
      {style.label}
    </span>
  );
}
