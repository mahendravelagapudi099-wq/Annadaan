"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Truck, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { applyReadTimeExpiry } from "@/lib/donation-utils";
import { haversineKm } from "@/lib/geo";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { EmptyState } from "@/components/ui/EmptyState";
import { PendingVerificationGate } from "@/components/PendingVerificationGate";

export default function VolunteerDashboardPage() {
  const router = useRouter();
  const { currentUser, donations, acceptPickup, locale } = useApp();
  const t = getTranslations(locale);
  const [tab, setTab] = useState<"available" | "mine">("available");

  if (currentUser && currentUser.verificationStatus !== "verified") {
    return <PendingVerificationGate />;
  }

  const volLoc = currentUser
    ? { lat: currentUser.lat, lng: currentUser.lng }
    : { lat: 17.4401, lng: 78.3489 };

  const normalized = donations.map((d) => applyReadTimeExpiry(d));
  const availablePickups = normalized.filter((d) => d.status === "claimed");
  const myPickups = normalized.filter((d) => currentUser && d.volunteerId === currentUser.id);
  const visible = tab === "available" ? availablePickups : myPickups;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{t.pickupsTitle}</h1>
        <p className="text-sm text-[#6B7280] dark:text-gray-400">
          Claimed donations ready for pickup across Hyderabad
        </p>
      </div>

      <div className="flex gap-2 border-b border-[#E5E7EB] dark:border-gray-800 pb-2">
        <button
          type="button"
          onClick={() => setTab("available")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "available" ? "bg-[#2E7D32] text-white" : "text-[#6B7280]"
          }`}
        >
          Needs Volunteer ({availablePickups.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("mine")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "mine" ? "bg-[#2E7D32] text-white" : "text-[#6B7280]"
          }`}
        >
          {t.myPickups} ({myPickups.length})
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title={tab === "available" ? "No pickups waiting" : "No pickups accepted yet"}
          description="When an NGO claims food, it appears here for volunteer delivery."
          icon={<Truck className="h-7 w-7" />}
        />
      ) : (
        <div className="space-y-3">
          {visible.map((d) => {
            const distKm = haversineKm(volLoc, { lat: d.lat, lng: d.lng });
            return (
              <Card key={d.id} className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold">{d.eventName}</h2>
                    <p className="text-xs text-[#6B7280]">
                      ~{d.approxMeals} meals • {distKm} km from you
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <StatusBadge status={d.status} />
                    <CountdownTimer safeUntil={d.safeUntil} compact />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-[#FFF8EE] dark:bg-gray-800/60 p-3">
                    <span className="font-bold text-[#6B7280] block mb-0.5">PICKUP</span>
                    <span className="flex items-start gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                      {d.address}, {d.area}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#E8F5E9]/60 dark:bg-emerald-950/30 p-3">
                    <span className="font-bold text-[#6B7280] block mb-0.5">DROP-OFF</span>
                    <span>
                      {d.claimedByName} — {d.claimedByAddress || "Hyderabad"}
                    </span>
                  </div>
                </div>

                {d.status === "claimed" ? (
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => {
                      const ok = acceptPickup(d.id);
                      if (ok) router.push(`/volunteer/pickup/${d.id}`);
                    }}
                  >
                    Accept Pickup
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Link href={`/volunteer/pickup/${d.id}`} className="block">
                    <Button variant="secondary" fullWidth>
                      Open Active Pickup
                    </Button>
                  </Link>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
