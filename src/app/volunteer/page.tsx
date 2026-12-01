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
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { DonationCardSkeleton } from "@/components/ui/Skeleton";
import { PendingVerificationGate } from "@/components/PendingVerificationGate";

export default function VolunteerDashboardPage() {
  const router = useRouter();
  const { currentUser, donations, loading, error, refreshData, acceptPickup, locale } = useApp();
  const t = getTranslations(locale);
  const [tab, setTab] = useState<"available" | "mine">("available");
  const [busyId, setBusyId] = useState<string | null>(null);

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
        <p className="text-sm text-[#5F6560] dark:text-[#9CA39D]">
          Claimed donations ready for pickup across Hyderabad
        </p>
      </div>

      <div className="flex gap-2 border-b border-[#E6E3DC] dark:border-[#2A2D2A] pb-2">
        <button
          type="button"
          onClick={() => setTab("available")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "available" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
          }`}
        >
          {t.needsVolunteer} ({availablePickups.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("mine")}
          className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold cursor-pointer ${
            tab === "mine" ? "bg-[#2D5A3D] text-white" : "text-[#5F6560]"
          }`}
        >
          {t.myPickups} ({myPickups.length})
        </button>
      </div>

      {error && <ErrorBanner message={error} retryLabel={t.retry} onRetry={refreshData} />}

      {loading ? (
        <div className="space-y-3">
          <DonationCardSkeleton />
          <DonationCardSkeleton />
        </div>
      ) : visible.length === 0 ? (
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
                    <p className="text-xs text-[#5F6560] tabular-nums">
                      ~{d.approxMeals} meals • {distKm} km from you
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <StatusBadge status={d.status} />
                    <CountdownTimer safeUntil={d.safeUntil} compact />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-[#FAF8F4] dark:bg-[#232523] p-3">
                    <span className="font-semibold text-[#5F6560] block mb-0.5">PICKUP</span>
                    <span className="flex items-start gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#2D5A3D] shrink-0 mt-0.5" />
                      {d.address}, {d.area}
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#EDF3EE]/60 dark:bg-[#1C2A21]/60 p-3">
                    <span className="font-semibold text-[#5F6560] block mb-0.5">DROP-OFF</span>
                    <span>
                      {d.claimedByName} — {d.claimedByAddress || "Hyderabad"}
                    </span>
                  </div>
                </div>

                {d.status === "claimed" ? (
                  <Button
                    variant="primary"
                    fullWidth
                    loading={busyId === d.id}
                    onClick={async () => {
                      setBusyId(d.id);
                      const ok = await acceptPickup(d.id);
                      setBusyId(null);
                      if (ok) router.push(`/volunteer/pickup/${d.id}`);
                    }}
                  >
                    {t.acceptPickup}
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
