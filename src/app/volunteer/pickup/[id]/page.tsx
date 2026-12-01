"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navigation, ShieldAlert, CheckCircle2, Camera, ArrowLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getTranslations } from "@/lib/i18n";
import { buildGoogleMapsDirectionsUrl } from "@/lib/geo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StepProgress } from "@/components/ui/StepProgress";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function ActivePickupPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { donations, markPickedUp, markDelivered, locale } = useApp();
  const t = getTranslations(locale);

  const donation = donations.find((d) => d.id === params.id);
  const [checkCovered, setCheckCovered] = useState(false);
  const [checkFresh, setCheckFresh] = useState(false);
  const [photoName, setPhotoName] = useState<string | undefined>(undefined);
  const [navigatedPickup, setNavigatedPickup] = useState(false);
  const [navigatedDropoff, setNavigatedDropoff] = useState(false);

  if (!donation) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <p className="font-bold">Pickup not found</p>
      </div>
    );
  }

  const currentStep =
    donation.status === "delivered" || donation.status === "completed"
      ? 4
      : donation.status === "picked_up"
      ? navigatedDropoff
        ? 4
        : 3
      : navigatedPickup
      ? 1
      : 0;

  return (
    <div className="max-w-xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/volunteer")}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B7280] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Pickups
        </button>
        <StatusBadge status={donation.status} />
      </div>

      <StepProgress
        steps={["Go Pickup", "Quality", "Picked Up", "Drop-off", "Delivered"]}
        currentStep={currentStep}
      />

      <div className="rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 border border-[#F59E0B]/40 px-4 py-3 flex items-start gap-2.5 text-xs text-[#92400E] dark:text-amber-200">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
        <span>{t.safetyNoticeBanner}</span>
      </div>

      <Card className="space-y-4">
        <h1 className="text-xl font-bold">{donation.eventName}</h1>
        <div className="text-sm space-y-1 text-[#6B7280] dark:text-gray-300">
          <p>
            <strong>Pickup:</strong> {donation.address}, {donation.area} ({donation.donorPhone})
          </p>
          <p>
            <strong>Drop-off:</strong> {donation.claimedByName} —{" "}
            {donation.claimedByAddress || "Hyderabad"} ({donation.claimedByPhone || "NGO"})
          </p>
        </div>

        {/* Single Large Action Flow */}
        {donation.status === "volunteer_assigned" && !navigatedPickup && (
          <a
            href={buildGoogleMapsDirectionsUrl(donation.lat, donation.lng)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setNavigatedPickup(true)}
            className="block"
          >
            <Button variant="primary" size="lg" fullWidth>
              <Navigation className="h-5 w-5" />
              1. Go to Pickup (Google Maps)
            </Button>
          </a>
        )}

        {donation.status === "volunteer_assigned" && navigatedPickup && (
          <div className="space-y-4 pt-2">
            <p className="text-sm font-bold">2. Confirm Food Quality</p>
            <label className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] dark:border-gray-700 p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checkCovered}
                onChange={(e) => setCheckCovered(e.target.checked)}
                className="h-5 w-5 accent-[#2E7D32]"
              />
              <span className="text-sm">Containers are sealed &amp; covered</span>
            </label>
            <label className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] dark:border-gray-700 p-3.5 cursor-pointer">
              <input
                type="checkbox"
                checked={checkFresh}
                onChange={(e) => setCheckFresh(e.target.checked)}
                className="h-5 w-5 accent-[#2E7D32]"
              />
              <span className="text-sm">Food smells fresh with no visible spoilage</span>
            </label>

            <label className="flex items-center gap-2 rounded-xl border border-dashed border-[#E5E7EB] dark:border-gray-700 p-3.5 text-sm text-[#6B7280] cursor-pointer">
              <Camera className="h-4 w-4 text-[#2E7D32]" />
              <span>{photoName ? `Photo attached: ${photoName}` : "Add optional pickup photo"}</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => setPhotoName(e.target.files?.[0]?.name)}
              />
            </label>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={!checkCovered || !checkFresh}
              onClick={() => markPickedUp(donation.id, true, photoName)}
            >
              <CheckCircle2 className="h-5 w-5" />
              3. Mark Picked Up
            </Button>
          </div>
        )}

        {donation.status === "picked_up" && !navigatedDropoff && (
          <a
            href={buildGoogleMapsDirectionsUrl(
              donation.claimedByLat ?? 17.4399,
              donation.claimedByLng ?? 78.4983
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setNavigatedDropoff(true)}
            className="block"
          >
            <Button variant="primary" size="lg" fullWidth>
              <Navigation className="h-5 w-5" />
              4. Go to Drop-off (Google Maps)
            </Button>
          </a>
        )}

        {donation.status === "picked_up" && navigatedDropoff && (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => markDelivered(donation.id)}
          >
            <CheckCircle2 className="h-5 w-5" />
            5. Mark Delivered
          </Button>
        )}

        {["delivered", "completed"].includes(donation.status) && (
          <div className="rounded-xl bg-[#E8F5E9] dark:bg-emerald-950/50 p-4 text-center text-sm font-semibold text-[#1B5E20] dark:text-emerald-200">
            Delivery complete! Thank you for serving Hyderabad.
          </div>
        )}
      </Card>
    </div>
  );
}
