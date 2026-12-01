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
      <Card className="transition-all group-hover:border-[#2E7D32]/50 group-hover:shadow-md">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h3 className="text-base font-bold text-[#1F2937] dark:text-white group-hover:text-[#2E7D32]">
              {donation.eventName}
            </h3>
            <p className="text-xs text-[#6B7280] dark:text-gray-400">
              {donation.donorOrgName} • {donation.area}
            </p>
          </div>
          <StatusBadge status={donation.status} />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] dark:text-gray-300 my-3">
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F5E9] dark:bg-emerald-950/60 text-[#1B5E20] dark:text-emerald-300 px-2.5 py-1 font-semibold">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            ~{donation.approxMeals} meals
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold ${
              hasNonVeg
                ? "bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                : "bg-green-50 text-green-800 dark:bg-green-950/50 dark:text-green-300"
            }`}
          >
            {hasNonVeg ? (
              <Drumstick className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {hasNonVeg ? "Veg & Non-Veg" : "Pure Veg"}
          </span>
          {typeof distanceKm === "number" && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-gray-100 dark:bg-gray-800 px-2.5 py-1 font-medium">
              <MapPin className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
              {distanceKm} km away
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E7EB] dark:border-gray-800">
          <span className="text-xs text-[#6B7280] dark:text-gray-400 truncate">
            {donation.items.map((i) => `${i.name} (${i.quantity} ${i.unit})`).join(", ")}
          </span>
          <CountdownTimer safeUntil={donation.safeUntil} compact />
        </div>
      </Card>
    </Link>
  );
}
