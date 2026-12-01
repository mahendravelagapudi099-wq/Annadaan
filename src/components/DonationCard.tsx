import React from "react";
import Link from "next/link";
import { MapPin, Users, Leaf, Drumstick } from "lucide-react";
import type { Donation } from "@/types/annadaan";
import { Card } from "./ui/Card";
import { StatusBadge } from "./ui/StatusBadge";
import { CountdownTimer } from "./ui/CountdownTimer";

interface DonationCardProps {
  donation: Donation;
  distanceKm?: number;
  href?: string;
}

export function DonationCard({ donation, distanceKm, href }: DonationCardProps) {
  const hasNonVeg = donation.items.some((item) => item.diet === "non_veg");
  const targetHref = href ?? `/donations/${donation.id}`;

  return (
    <Link href={targetHref} className="block group focus-visible:outline-none">
      <Card className="transition-colors group-hover:border-[#2D5A3D]/45">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h3 className="text-base font-semibold text-[#1C1F1D] dark:text-[#F3F4F1] group-hover:text-[#2D5A3D] dark:group-hover:text-[#86B896]">
              {donation.eventName}
            </h3>
            <p className="text-xs text-[#5F6560] dark:text-[#9CA39D]">
              {donation.donorOrgName} • {donation.area}
            </p>
          </div>
          <StatusBadge status={donation.status} />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs my-3">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#EDF3EE] dark:bg-[#1C2A21] text-[#1F422B] dark:text-[#CBE0D0] px-2.5 py-1 font-medium tabular-nums">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            ~{donation.approxMeals} meals
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F3EE] dark:bg-[#232523] text-[#1C1F1D] dark:text-[#D1D5D1] px-2.5 py-1 font-medium">
            {hasNonVeg ? (
              <Drumstick className="h-3.5 w-3.5 text-[#8A4F14]" aria-hidden="true" />
            ) : (
              <Leaf className="h-3.5 w-3.5 text-[#2D5A3D]" aria-hidden="true" />
            )}
            {hasNonVeg ? "Veg & Non-Veg" : "Pure Veg"}
          </span>
          {typeof distanceKm === "number" && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F3EE] dark:bg-[#232523] text-[#5F6560] dark:text-[#9CA39D] px-2.5 py-1 font-medium tabular-nums">
              <MapPin className="h-3.5 w-3.5 text-[#2D5A3D]" aria-hidden="true" />
              {distanceKm} km away
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E6E3DC] dark:border-[#2A2D2A]">
          <span className="text-xs text-[#5F6560] dark:text-[#9CA39D] truncate">
            {donation.items.map((i) => `${i.name} (${i.quantity} ${i.unit})`).join(", ")}
          </span>
          <CountdownTimer safeUntil={donation.safeUntil} compact />
        </div>
      </Card>
    </Link>
  );
}
